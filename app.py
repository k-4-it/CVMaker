from flask import Flask, render_template, request, redirect, url_for, flash, jsonify, send_file
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash, check_password_hash
import os
import json
from datetime import datetime

# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'cv-builder-secret-key-2025')
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///cv_builder.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['STRIPE_API_KEY'] = os.getenv('STRIPE_API_KEY', '')

# Initialize extensions
db = SQLAlchemy(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'login'
login_manager.login_message = 'يرجى تسجيل الدخول للوصول إلى هذه الصفحة'

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    is_premium = db.Column(db.Boolean, default=False)
    is_admin = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    cvs = db.relationship('CV', backref='owner', lazy=True, cascade='all, delete-orphan')

class CV(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    title = db.Column(db.String(100), nullable=False, default='سيرة ذاتية جديدة')
    template_name = db.Column(db.String(50), nullable=False)
    color_theme = db.Column(db.String(20), default='blue')
    language = db.Column(db.String(10), default='ar')
    data = db.Column(db.Text)  # JSON data of CV fields
    is_public = db.Column(db.Boolean, default=False)
    public_token = db.Column(db.String(100), unique=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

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
    return User.query.get(int(user_id))

# Routes
@app.route('/')
def index():
    templates = Template.query.filter_by(is_active=True).all()
    return render_template('index.html', templates=templates)

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form['username']
        email = request.form['email']
        password = request.form['password']
        
        # Check if user exists
        if User.query.filter_by(email=email).first():
            flash('البريد الإلكتروني مسجل بالفعل')
            return render_template('register.html')
        
        if User.query.filter_by(username=username).first():
            flash('اسم المستخدم موجود بالفعل')
            return render_template('register.html')
        
        # Create new user
        hashed_password = generate_password_hash(password)
        user = User(username=username, email=email, password=hashed_password)
        db.session.add(user)
        db.session.commit()
        
        flash('تم التسجيل بنجاح! سجّل الدخول الآن.')
        return redirect(url_for('login'))
    
    return render_template('register.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email_or_username = request.form['email_or_username']
        password = request.form['password']
        
        # Try to find user by email or username
        user = User.query.filter(
            (User.email == email_or_username) | (User.username == email_or_username)
        ).first()
        
        if user and check_password_hash(user.password, password):
            login_user(user)
            next_page = request.args.get('next')
            return redirect(next_page) if next_page else redirect(url_for('dashboard'))
        
        flash('بيانات الدخول غير صحيحة')
    
    return render_template('login.html')

@app.route('/logout')
@login_required
def logout():
    logout_user()
    flash('تم تسجيل الخروج بنجاح')
    return redirect(url_for('index'))

@app.route('/dashboard')
@login_required
def dashboard():
    user_cvs = CV.query.filter_by(user_id=current_user.id).order_by(CV.updated_at.desc()).all()
    stats = {
        'total_cvs': len(user_cvs),
        'premium_templates': Template.query.filter_by(is_premium=True).count(),
        'account_type': 'Premium' if current_user.is_premium else 'مجاني'
    }
    return render_template('dashboard.html', cvs=user_cvs, stats=stats)

@app.route('/cv-builder')
@app.route('/cv-builder/<int:cv_id>')
@login_required
def cv_builder(cv_id=None):
    cv = None
    if cv_id:
        cv = CV.query.filter_by(id=cv_id, user_id=current_user.id).first_or_404()
    
    templates = Template.query.filter_by(is_active=True).all()
    return render_template('cv_builder.html', cv=cv, templates=templates)

@app.route('/api/save-cv', methods=['POST'])
@login_required
def save_cv():
    data = request.json
    cv_id = data.get('cv_id')
    
    if cv_id:
        # Update existing CV
        cv = CV.query.filter_by(id=cv_id, user_id=current_user.id).first_or_404()
        cv.title = data.get('title', cv.title)
        cv.template_name = data.get('template_name', cv.template_name)
        cv.color_theme = data.get('color_theme', cv.color_theme)
        cv.language = data.get('language', cv.language)
        cv.data = json.dumps(data.get('cv_data', {}))
        cv.updated_at = datetime.utcnow()
    else:
        # Create new CV
        cv = CV(
            user_id=current_user.id,
            title=data.get('title', 'سيرة ذاتية جديدة'),
            template_name=data.get('template_name', 'classic'),
            color_theme=data.get('color_theme', 'blue'),
            language=data.get('language', 'ar'),
            data=json.dumps(data.get('cv_data', {}))
        )
        db.session.add(cv)
    
    db.session.commit()
    return jsonify({'success': True, 'cv_id': cv.id})

@app.route('/pricing')
def pricing():
    templates = Template.query.filter_by(is_premium=True, is_active=True).all()
    plans = [
        {
            'name': 'مجاني',
            'name_en': 'Free',
            'price': 0,
            'features': ['3 قوالب أساسية', 'تصدير PDF', 'حفظ سحابي محدود'],
            'features_en': ['3 basic templates', 'PDF export', 'Limited cloud storage']
        },
        {
            'name': 'شهري',
            'name_en': 'Monthly',
            'price': 3,
            'currency': 'OMR',
            'features': ['جميع القوالب', 'تصدير متقدم', 'دعم AI', 'مزامنة سحابية'],
            'features_en': ['All templates', 'Advanced export', 'AI support', 'Cloud sync']
        },
        {
            'name': 'احترافي',
            'name_en': 'Professional',
            'price': 15,
            'currency': 'OMR',
            'features': ['كتابة احترافية', 'استشارة شخصية', 'مراجعة خبير', 'ضمان المقابلة'],
            'features_en': ['Professional writing', 'Personal consultation', 'Expert review', 'Interview guarantee']
        }
    ]
    return render_template('pricing.html', plans=plans, templates=templates)

@app.route('/templates')
def templates():
    all_templates = Template.query.filter_by(is_active=True).all()
    return render_template('templates.html', templates=all_templates)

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
            password=generate_password_hash('admin123'),
            is_admin=True,
            is_premium=True
        )
        db.session.add(admin)
        db.session.commit()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)