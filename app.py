from flask import Flask, render_template, request, redirect, url_for, flash, jsonify, make_response
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, UserMixin, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash, check_password_hash
import os
import json
import uuid
from datetime import datetime, timedelta

# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'cv-builder-secret-key-2025-smart-routes')
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///cv_builder.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SQLALCHEMY_ENGINE_OPTIONS'] = {
    'pool_timeout': 20,
    'pool_recycle': -1,
    'pool_pre_ping': True
}

# Initialize extensions
db = SQLAlchemy(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'auth_login'
login_manager.login_message = 'يرجى تسجيل الدخول للوصول إلى هذه الصفحة'
login_manager.login_message_category = 'info'

# Models with intelligent error handling
class User(UserMixin, db.Model):
    id = db.Column(db.String(50), primary_key=True, default=lambda: str(uuid.uuid4()))
    username = db.Column(db.String(50), unique=True, nullable=False, index=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password = db.Column(db.String(255), nullable=False)
    first_name = db.Column(db.String(50))
    last_name = db.Column(db.String(50))
    phone = db.Column(db.String(20))
    is_premium = db.Column(db.Boolean, default=False)
    is_admin = db.Column(db.Boolean, default=False)
    is_active = db.Column(db.Boolean, default=True)
    email_verified = db.Column(db.Boolean, default=False)
    last_login = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    cvs = db.relationship('CV', backref='owner', lazy='dynamic', cascade='all, delete-orphan')
    payments = db.relationship('Payment', backref='user', lazy='dynamic')
    
    def get_id(self):
        return str(self.id)
    
    def check_password(self, password):
        return check_password_hash(self.password, password)
    
    def set_password(self, password):
        self.password = generate_password_hash(password)
    
    @property
    def full_name(self):
        return f"{self.first_name or ''} {self.last_name or ''}".strip() or self.username
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'full_name': self.full_name,
            'is_premium': self.is_premium,
            'is_admin': self.is_admin,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class CV(db.Model):
    id = db.Column(db.String(50), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(50), db.ForeignKey('user.id'), nullable=False, index=True)
    title = db.Column(db.String(200), nullable=False, default='سيرة ذاتية جديدة')
    template_name = db.Column(db.String(50), nullable=False, default='classic')
    color_theme = db.Column(db.String(20), default='blue')
    language = db.Column(db.String(10), default='ar')
    data = db.Column(db.Text)  # JSON data of CV fields
    is_public = db.Column(db.Boolean, default=False)
    public_token = db.Column(db.String(100), unique=True, index=True)
    download_count = db.Column(db.Integer, default=0)
    view_count = db.Column(db.Integer, default=0)
    status = db.Column(db.String(20), default='draft')  # draft, published, archived
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def generate_public_token(self):
        if not self.public_token:
            self.public_token = str(uuid.uuid4())
            db.session.commit()
        return self.public_token
    
    def increment_downloads(self):
        self.download_count = (self.download_count or 0) + 1
        db.session.commit()
    
    def increment_views(self):
        self.view_count = (self.view_count or 0) + 1
        db.session.commit()
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'template_name': self.template_name,
            'color_theme': self.color_theme,
            'language': self.language,
            'is_public': self.is_public,
            'download_count': self.download_count,
            'view_count': self.view_count,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

class Template(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    display_name_ar = db.Column(db.String(100), nullable=False)
    display_name_en = db.Column(db.String(100), nullable=False)
    is_premium = db.Column(db.Boolean, default=False)
    price = db.Column(db.Float, default=0.0)
    rating = db.Column(db.Float, default=0.0)
    usage_count = db.Column(db.Integer, default=0)
    preview_image = db.Column(db.String(200))
    is_active = db.Column(db.Boolean, default=True)

class Payment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    payment_type = db.Column(db.String(50))  # subscription, template, service
    amount = db.Column(db.Float, nullable=False)
    currency = db.Column(db.String(10), default='OMR')
    stripe_payment_id = db.Column(db.String(200))
    status = db.Column(db.String(20), default='pending')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

@login_manager.user_loader
def load_user(user_id):
    try:
        return User.query.get(str(user_id))
    except Exception as e:
        app.logger.error(f"Error loading user {user_id}: {e}")
        return None

# Error handlers
@app.errorhandler(404)
def not_found_error(error):
    return render_template('errors/404.html'), 404

@app.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return render_template('errors/500.html'), 500

@app.errorhandler(403)
def forbidden_error(error):
    return render_template('errors/403.html'), 403

# Smart route decorators
def smart_route_handler(f):
    """Intelligent route handler with error management"""
    def decorated_function(*args, **kwargs):
        try:
            return f(*args, **kwargs)
        except Exception as e:
            app.logger.error(f"Route error in {f.__name__}: {e}")
            db.session.rollback()
            flash('حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.', 'error')
            return redirect(request.referrer or url_for('index'))
    decorated_function.__name__ = f.__name__
    return decorated_function

# Smart Routes with intelligent error handling
@app.route('/')
@smart_route_handler
def index():
    """Landing page with template showcase"""
    templates = Template.query.filter_by(is_active=True).limit(6).all()
    stats = {
        'total_users': User.query.filter_by(is_active=True).count(),
        'total_cvs': CV.query.count(),
        'total_downloads': db.session.query(db.func.sum(CV.download_count)).scalar() or 0
    }
    return render_template('index.html', templates=templates, stats=stats)

@app.route('/register', methods=['GET', 'POST'])
@smart_route_handler
def auth_register():
    """Intelligent user registration with validation"""
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    
    if request.method == 'POST':
        try:
            # Extract and validate form data
            username = request.form.get('username', '').strip()
            email = request.form.get('email', '').strip().lower()
            password = request.form.get('password', '')
            confirm_password = request.form.get('confirm_password', '')
            first_name = request.form.get('first_name', '').strip()
            last_name = request.form.get('last_name', '').strip()
            
            # Validation
            errors = []
            if len(username) < 3:
                errors.append('اسم المستخدم يجب أن يكون 3 أحرف على الأقل')
            if len(password) < 8:
                errors.append('كلمة المرور يجب أن تكون 8 أحرف على الأقل')
            if password != confirm_password:
                errors.append('كلمات المرور غير متطابقة')
            if '@' not in email:
                errors.append('البريد الإلكتروني غير صحيح')
            
            # Check existing users
            if User.query.filter_by(email=email).first():
                errors.append('البريد الإلكتروني مسجل بالفعل')
            if User.query.filter_by(username=username).first():
                errors.append('اسم المستخدم موجود بالفعل')
            
            if errors:
                for error in errors:
                    flash(error, 'error')
                return render_template('register.html')
            
            # Create new user
            user = User(
                username=username,
                email=email,
                first_name=first_name,
                last_name=last_name
            )
            user.set_password(password)
            
            db.session.add(user)
            db.session.commit()
            
            flash('تم التسجيل بنجاح! سجّل الدخول الآن.', 'success')
            return redirect(url_for('auth_login'))
            
        except Exception as e:
            db.session.rollback()
            app.logger.error(f"Registration error: {e}")
            flash('حدث خطأ في التسجيل. يرجى المحاولة مرة أخرى.', 'error')
    
    return render_template('register.html')

@app.route('/login', methods=['GET', 'POST'])
@smart_route_handler
def auth_login():
    """Intelligent login with multiple authentication methods"""
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    
    if request.method == 'POST':
        try:
            email_or_username = request.form.get('email_or_username', '').strip()
            password = request.form.get('password', '')
            remember_me = bool(request.form.get('remember'))
            
            if not email_or_username or not password:
                flash('يرجى إدخال جميع البيانات المطلوبة', 'error')
                return render_template('login.html')
            
            # Smart user lookup - email or username
            user = User.query.filter(
                db.or_(
                    User.email == email_or_username.lower(),
                    User.username == email_or_username
                ),
                User.is_active == True
            ).first()
            
            if user and user.check_password(password):
                # Update last login
                user.last_login = datetime.utcnow()
                db.session.commit()
                
                login_user(user, remember=remember_me)
                
                # Smart redirect handling
                next_page = request.args.get('next')
                if next_page and next_page.startswith('/'):
                    return redirect(next_page)
                
                flash(f'مرحباً بك، {user.full_name}!', 'success')
                return redirect(url_for('dashboard'))
            else:
                flash('بيانات الدخول غير صحيحة', 'error')
                
        except Exception as e:
            app.logger.error(f"Login error: {e}")
            flash('حدث خطأ في تسجيل الدخول. يرجى المحاولة مرة أخرى.', 'error')
    
    return render_template('login.html')

@app.route('/logout')
@login_required
@smart_route_handler
def auth_logout():
    """Smart logout with session cleanup"""
    username = current_user.username
    logout_user()
    flash(f'تم تسجيل الخروج بنجاح. وداعاً {username}!', 'info')
    return redirect(url_for('index'))

@app.route('/dashboard')
@login_required
@smart_route_handler
def dashboard():
    """Smart dashboard with comprehensive user analytics"""
    try:
        user_cvs = current_user.cvs.order_by(CV.updated_at.desc()).limit(10).all()
        
        # Smart statistics calculation
        stats = {
            'total_cvs': current_user.cvs.count(),
            'total_downloads': sum(cv.download_count or 0 for cv in current_user.cvs),
            'total_views': sum(cv.view_count or 0 for cv in current_user.cvs),
            'premium_templates': Template.query.filter_by(is_premium=True, is_active=True).count(),
            'account_type': 'Premium' if current_user.is_premium else 'مجاني',
            'account_status': 'نشط' if current_user.is_active else 'معطل',
            'member_since': current_user.created_at.strftime('%Y-%m-%d') if current_user.created_at else 'غير محدد'
        }
        
        # Recent activity
        recent_activity = []
        for cv in user_cvs[:5]:
            recent_activity.append({
                'type': 'cv_update',
                'title': cv.title,
                'date': cv.updated_at,
                'action': 'تم التحديث'
            })
        
        return render_template('dashboard.html', 
                             cvs=user_cvs, 
                             stats=stats, 
                             recent_activity=recent_activity)
    except Exception as e:
        app.logger.error(f"Dashboard error: {e}")
        flash('حدث خطأ في تحميل لوحة التحكم', 'error')
        return redirect(url_for('index'))

@app.route('/cv-builder')
@app.route('/cv-builder/<cv_id>')
@login_required
@smart_route_handler
def cv_builder(cv_id=None):
    """Smart CV builder with template management"""
    cv = None
    if cv_id:
        cv = CV.query.filter_by(id=cv_id, user_id=current_user.id).first()
        if not cv:
            flash('السيرة الذاتية غير موجودة أو ليس لديك صلاحية للوصول إليها', 'error')
            return redirect(url_for('dashboard'))
    
    # Smart template filtering based on user type
    if current_user.is_premium:
        templates = Template.query.filter_by(is_active=True).all()
    else:
        templates = Template.query.filter_by(is_active=True, is_premium=False).all()
    
    # Color themes
    color_themes = [
        {'name': 'blue', 'color': '#3b82f6', 'label': 'أزرق'},
        {'name': 'green', 'color': '#10b981', 'label': 'أخضر'},
        {'name': 'purple', 'color': '#8b5cf6', 'label': 'بنفسجي'},
        {'name': 'red', 'color': '#ef4444', 'label': 'أحمر'},
        {'name': 'orange', 'color': '#f97316', 'label': 'برتقالي'},
        {'name': 'pink', 'color': '#ec4899', 'label': 'وردي'},
        {'name': 'indigo', 'color': '#6366f1', 'label': 'نيلي'},
        {'name': 'gray', 'color': '#6b7280', 'label': 'رمادي'}
    ]
    
    return render_template('cv_builder.html', 
                         cv=cv, 
                         templates=templates, 
                         color_themes=color_themes)

@app.route('/api/save-cv', methods=['POST'])
@login_required
@smart_route_handler
def api_save_cv():
    """Smart CV saving with validation"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'error': 'لا توجد بيانات للحفظ'}), 400
        
        cv_id = data.get('cv_id')
        
        if cv_id:
            # Update existing CV
            cv = CV.query.filter_by(id=cv_id, user_id=current_user.id).first()
            if not cv:
                return jsonify({'success': False, 'error': 'السيرة الذاتية غير موجودة'}), 404
            
            cv.title = data.get('title', cv.title)
            cv.template_name = data.get('template_name', cv.template_name)
            cv.color_theme = data.get('color_theme', cv.color_theme)
            cv.language = data.get('language', cv.language)
            cv.data = json.dumps(data.get('cv_data', {}), ensure_ascii=False)
            cv.updated_at = datetime.utcnow()
        else:
            # Create new CV
            cv = CV(
                user_id=current_user.id,
                title=data.get('title', 'سيرة ذاتية جديدة'),
                template_name=data.get('template_name', 'classic'),
                color_theme=data.get('color_theme', 'blue'),
                language=data.get('language', 'ar'),
                data=json.dumps(data.get('cv_data', {}), ensure_ascii=False)
            )
            db.session.add(cv)
        
        db.session.commit()
        return jsonify({
            'success': True, 
            'cv_id': cv.id,
            'message': 'تم حفظ السيرة الذاتية بنجاح'
        })
        
    except Exception as e:
        db.session.rollback()
        app.logger.error(f"Save CV error: {e}")
        return jsonify({'success': False, 'error': 'حدث خطأ في حفظ السيرة الذاتية'}), 500

@app.route('/pricing')
@smart_route_handler
def pricing():
    """Smart pricing page with dynamic content"""
    templates = Template.query.filter_by(is_premium=True, is_active=True).limit(6).all()
    
    plans = [
        {
            'name': 'مجاني',
            'name_en': 'Free',
            'price': 0,
            'currency': 'OMR',
            'period': 'إلى الأبد',
            'popular': False,
            'features': [
                '3 قوالب أساسية',
                'تصدير PDF عادي',
                '5 سير ذاتية كحد أقصى',
                'حفظ سحابي محدود',
                'دعم فني محدود'
            ],
            'features_en': [
                '3 basic templates',
                'Standard PDF export',
                'Up to 5 CVs',
                'Limited cloud storage',
                'Limited support'
            ]
        },
        {
            'name': 'شهري',
            'name_en': 'Monthly',
            'price': 3,
            'currency': 'OMR',
            'period': 'شهرياً',
            'popular': True,
            'features': [
                'جميع القوالب (12+)',
                'تصدير PDF متقدم',
                'سير ذاتية غير محدودة',
                'دعم الذكاء الاصطناعي',
                'مزامنة سحابية كاملة',
                'دعم فني 24/7',
                'تحليل المطابقة مع الوظائف'
            ],
            'features_en': [
                'All templates (12+)',
                'Advanced PDF export',
                'Unlimited CVs',
                'AI support',
                'Full cloud sync',
                '24/7 support',
                'Job matching analysis'
            ]
        },
        {
            'name': 'احترافي',
            'name_en': 'Professional',
            'price': 15,
            'currency': 'OMR',
            'period': 'خدمة واحدة',
            'popular': False,
            'features': [
                'كتابة احترافية للسيرة الذاتية',
                'استشارة شخصية مع خبير',
                'مراجعة وتحسين شامل',
                'خطاب تقديم مخصص',
                'ملف LinkedIn محترف',
                'ضمان رضا 100%',
                'دعم فني أولوية عالية'
            ],
            'features_en': [
                'Professional CV writing',
                'Personal expert consultation',
                'Comprehensive review',
                'Custom cover letter',
                'Professional LinkedIn profile',
                '100% satisfaction guarantee',
                'Priority support'
            ]
        }
    ]
    
    return render_template('pricing.html', plans=plans, templates=templates)

@app.route('/templates')
@smart_route_handler
def templates():
    """Smart templates gallery with filtering"""
    all_templates = Template.query.filter_by(is_active=True).order_by(Template.usage_count.desc()).all()
    
    # Template categories for better organization
    template_categories = {
        'free': [t for t in all_templates if not t.is_premium],
        'premium': [t for t in all_templates if t.is_premium],
        'popular': [t for t in all_templates if t.usage_count > 10],
        'new': Template.query.filter_by(is_active=True).order_by(Template.id.desc()).limit(3).all()
    }
    
    return render_template('templates.html', 
                         templates=all_templates, 
                         categories=template_categories)

@app.route('/admin')
@login_required
def admin_panel():
    if not current_user.is_admin:
        flash('غير مصرح لك بالوصول إلى لوحة الإدارة')
        return redirect(url_for('dashboard'))
    
    # Admin statistics
    stats = {
        'total_users': User.query.count(),
        'total_cvs': CV.query.count(),
        'premium_users': User.query.filter_by(is_premium=True).count(),
        'total_templates': Template.query.count(),
        'total_revenue': db.session.query(db.func.sum(Payment.amount)).filter_by(status='completed').scalar() or 0
    }
    
    recent_users = User.query.order_by(User.created_at.desc()).limit(5).all()
    recent_cvs = CV.query.order_by(CV.created_at.desc()).limit(10).all()
    
    return render_template('admin.html', stats=stats, recent_users=recent_users, recent_cvs=recent_cvs)

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/about')
def about():
    return render_template('about.html')

# Initialize database
with app.app_context():
    db.create_all()
    
    # Create default templates if none exist
    if Template.query.count() == 0:
        default_templates = [
            Template(name='classic', display_name_ar='كلاسيكي', display_name_en='Classic', is_premium=False),
            Template(name='modern', display_name_ar='حديث', display_name_en='Modern', is_premium=False),
            Template(name='minimal', display_name_ar='بسيط', display_name_en='Minimal', is_premium=False),
            Template(name='professional', display_name_ar='احترافي', display_name_en='Professional', is_premium=True, price=2.0),
            Template(name='creative', display_name_ar='إبداعي', display_name_en='Creative', is_premium=True, price=2.5),
            Template(name='elegant', display_name_ar='أنيق', display_name_en='Elegant', is_premium=True, price=2.0),
        ]
        for template in default_templates:
            db.session.add(template)
        db.session.commit()
    
    # Create admin user if none exists
    if not User.query.filter_by(is_admin=True).first():
        admin = User(
            username='admin',
            email='admin@cvbuilder.om',
            first_name='Admin',
            last_name='System',
            is_admin=True,
            is_premium=True
        )
        admin.set_password('admin123')
        db.session.add(admin)
        db.session.commit()
        print("Admin user created: admin / admin123")

# Additional routes for missing pages
@app.route('/about')
@smart_route_handler
def about():
    """About page with company information"""
    return render_template('about.html')

@app.route('/contact')
@smart_route_handler
def contact():
    """Contact page with support information"""
    return render_template('contact.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)