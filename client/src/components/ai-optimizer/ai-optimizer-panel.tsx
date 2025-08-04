import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Sparkles, 
  Target, 
  TrendingUp, 
  CheckCircle, 
  XCircle, 
  Lightbulb,
  Wand2,
  BarChart3,
  Search,
  RefreshCw
} from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { useMutation } from '@tanstack/react-query';

interface OptimizationSuggestion {
  section: string;
  originalText: string;
  suggestedText: string;
  reasoning: string;
  improvementType: 'grammar' | 'impact' | 'keywords' | 'structure' | 'clarity';
  confidenceScore: number;
}

interface JobMatchAnalysis {
  score: number;
  strengths: string[];
  gaps: string[];
  recommendations: string[];
}

interface AIOptimizerPanelProps {
  cvData: any;
  onUpdateSection: (section: string, content: string) => void;
}

export function AIOptimizerPanel({ cvData, onUpdateSection }: AIOptimizerPanelProps) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('section-optimizer');
  const [selectedSection, setSelectedSection] = useState('summary');
  const [jobDescription, setJobDescription] = useState('');
  const [targetJobTitle, setTargetJobTitle] = useState('');
  const [targetIndustry, setTargetIndustry] = useState('');
  const [suggestions, setSuggestions] = useState<OptimizationSuggestion[]>([]);
  const [jobMatchData, setJobMatchData] = useState<JobMatchAnalysis | null>(null);
  const [keywords, setKeywords] = useState<string[]>([]);

  // Section Optimizer Mutation
  const sectionOptimizerMutation = useMutation({
    mutationFn: async (data: {
      section: string;
      content: string;
      jobTitle?: string;
      industry?: string;
    }) => {
      const response = await apiRequest('POST', '/api/ai/optimize-section', {
        ...data,
        language
      });
      return response.json();
    },
    onSuccess: (data) => {
      setSuggestions(data.suggestions || []);
      toast({
        title: language === 'ar' ? 'تم التحليل بنجاح' : 'Analysis Complete',
        description: language === 'ar' 
          ? `تم العثور على ${data.suggestions?.length || 0} اقتراح للتحسين`
          : `Found ${data.suggestions?.length || 0} improvement suggestions`
      });
    },
    onError: (error) => {
      toast({
        title: language === 'ar' ? 'خطأ في التحليل' : 'Analysis Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  });

  // Job Match Analyzer Mutation
  const jobMatchMutation = useMutation({
    mutationFn: async (data: { cvContent: string; jobDescription: string }) => {
      const response = await apiRequest('POST', '/api/ai/job-match', {
        ...data,
        language
      });
      return response.json();
    },
    onSuccess: (data) => {
      setJobMatchData(data);
      toast({
        title: language === 'ar' ? 'تحليل التوافق مكتمل' : 'Job Match Analysis Complete',
        description: language === 'ar' 
          ? `نسبة التوافق: ${data.score}%`
          : `Match Score: ${data.score}%`
      });
    },
    onError: (error) => {
      toast({
        title: language === 'ar' ? 'خطأ في تحليل التوافق' : 'Job Match Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  });

  // Keywords Generator Mutation
  const keywordsMutation = useMutation({
    mutationFn: async (data: { jobTitle: string; industry: string }) => {
      const response = await apiRequest('POST', '/api/ai/keywords', {
        ...data,
        language
      });
      return response.json();
    },
    onSuccess: (data) => {
      setKeywords(data.keywords || []);
      toast({
        title: language === 'ar' ? 'تم توليد الكلمات المفتاحية' : 'Keywords Generated',
        description: language === 'ar' 
          ? `تم توليد ${data.keywords?.length || 0} كلمة مفتاحية`
          : `Generated ${data.keywords?.length || 0} keywords`
      });
    },
    onError: (error) => {
      toast({
        title: language === 'ar' ? 'خطأ في توليد الكلمات' : 'Keywords Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  });

  const handleOptimizeSection = () => {
    const sectionContent = getSectionContent(selectedSection);
    if (!sectionContent.trim()) {
      toast({
        title: language === 'ar' ? 'محتوى فارغ' : 'Empty Content',
        description: language === 'ar' 
          ? 'يرجى إضافة محتوى للقسم المحدد أولاً'
          : 'Please add content to the selected section first',
        variant: 'destructive'
      });
      return;
    }

    sectionOptimizerMutation.mutate({
      section: selectedSection,
      content: sectionContent,
      jobTitle: targetJobTitle || undefined,
      industry: targetIndustry || undefined
    });
  };

  const handleJobMatch = () => {
    if (!jobDescription.trim()) {
      toast({
        title: language === 'ar' ? 'وصف وظيفي مطلوب' : 'Job Description Required',
        description: language === 'ar' 
          ? 'يرجى إدخال وصف الوظيفة للتحليل'
          : 'Please enter job description for analysis',
        variant: 'destructive'
      });
      return;
    }

    const cvContent = JSON.stringify(cvData.cvState.data);
    jobMatchMutation.mutate({
      cvContent,
      jobDescription
    });
  };

  const handleGenerateKeywords = () => {
    if (!targetJobTitle.trim() || !targetIndustry.trim()) {
      toast({
        title: language === 'ar' ? 'معلومات مطلوبة' : 'Information Required',
        description: language === 'ar' 
          ? 'يرجى إدخال المسمى الوظيفي والمجال'
          : 'Please enter job title and industry',
        variant: 'destructive'
      });
      return;
    }

    keywordsMutation.mutate({
      jobTitle: targetJobTitle,
      industry: targetIndustry
    });
  };

  const getSectionContent = (section: string): string => {
    const data = cvData.cvState.data;
    switch (section) {
      case 'summary':
        return data.personalInfo?.summary || '';
      case 'experience':
        return data.experiences?.map((e: any) => `${e.jobTitle} - ${e.company}: ${e.description}`).join('\n') || '';
      case 'skills':
        return [...(data.skills?.technical || []), ...(data.skills?.soft || [])]
          .map((s: any) => s.name).join(', ') || '';
      case 'education':
        return data.education?.map((e: any) => `${e.degree} - ${e.institution}`).join('\n') || '';
      default:
        return '';
    }
  };

  const getImprovementTypeColor = (type: string) => {
    const colors = {
      grammar: 'bg-red-100 text-red-800',
      impact: 'bg-orange-100 text-orange-800',
      keywords: 'bg-blue-100 text-blue-800',
      structure: 'bg-green-100 text-green-800',
      clarity: 'bg-purple-100 text-purple-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getImprovementTypeIcon = (type: string) => {
    const icons = {
      grammar: CheckCircle,
      impact: TrendingUp,
      keywords: Search,
      structure: BarChart3,
      clarity: Lightbulb
    };
    return icons[type as keyof typeof icons] || Sparkles;
  };

  const applySuggestion = (suggestion: OptimizationSuggestion) => {
    onUpdateSection(suggestion.section, suggestion.suggestedText);
    toast({
      title: language === 'ar' ? 'تم تطبيق التحسين' : 'Improvement Applied',
      description: language === 'ar' 
        ? 'تم تحديث المحتوى بالاقتراح المحدد'
        : 'Content updated with the suggested improvement'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-blue-600" />
            {language === 'ar' ? 'محسن السيرة الذاتية بالذكاء الاصطناعي' : 'AI-Powered Resume Optimizer'}
          </CardTitle>
          <CardDescription>
            {language === 'ar' 
              ? 'استخدم الذكاء الاصطناعي لتحسين محتوى سيرتك الذاتية وزيادة فرص حصولك على الوظيفة'
              : 'Use AI to optimize your resume content and increase your chances of landing the job'
            }
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Target Job Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {language === 'ar' ? 'إعدادات الوظيفة المستهدفة' : 'Target Job Settings'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                {language === 'ar' ? 'المسمى الوظيفي المستهدف' : 'Target Job Title'}
              </label>
              <input
                type="text"
                value={targetJobTitle}
                onChange={(e) => setTargetJobTitle(e.target.value)}
                placeholder={language === 'ar' ? 'مثال: مطور برمجيات' : 'e.g., Software Developer'}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                {language === 'ar' ? 'المجال' : 'Industry'}
              </label>
              <input
                type="text"
                value={targetIndustry}
                onChange={(e) => setTargetIndustry(e.target.value)}
                placeholder={language === 'ar' ? 'مثال: تكنولوجيا المعلومات' : 'e.g., Information Technology'}
                className="w-full p-2 border rounded-lg"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Tools Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="section-optimizer">
            {language === 'ar' ? 'محسن الأقسام' : 'Section Optimizer'}
          </TabsTrigger>
          <TabsTrigger value="job-match">
            {language === 'ar' ? 'تحليل التوافق' : 'Job Match'}
          </TabsTrigger>
          <TabsTrigger value="keywords">
            {language === 'ar' ? 'الكلمات المفتاحية' : 'Keywords'}
          </TabsTrigger>
        </TabsList>

        {/* Section Optimizer Tab */}
        <TabsContent value="section-optimizer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-600" />
                {language === 'ar' ? 'محسن الأقسام' : 'Section Optimizer'}
              </CardTitle>
              <CardDescription>
                {language === 'ar' 
                  ? 'اختر قسماً من سيرتك الذاتية للحصول على اقتراحات تحسين ذكية'
                  : 'Select a section from your resume to get intelligent improvement suggestions'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'ar' ? 'اختر القسم' : 'Select Section'}
                </label>
                <Select value={selectedSection} onValueChange={setSelectedSection}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="summary">
                      {language === 'ar' ? 'الملخص الشخصي' : 'Professional Summary'}
                    </SelectItem>
                    <SelectItem value="experience">
                      {language === 'ar' ? 'الخبرات العملية' : 'Work Experience'}
                    </SelectItem>
                    <SelectItem value="skills">
                      {language === 'ar' ? 'المهارات' : 'Skills'}
                    </SelectItem>
                    <SelectItem value="education">
                      {language === 'ar' ? 'التعليم' : 'Education'}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handleOptimizeSection}
                disabled={sectionOptimizerMutation.isPending}
                className="w-full"
              >
                {sectionOptimizerMutation.isPending ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4 mr-2" />
                )}
                {language === 'ar' ? 'تحليل وتحسين القسم' : 'Analyze & Optimize Section'}
              </Button>

              {/* Suggestions Results */}
              {suggestions.length > 0 && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">
                    {language === 'ar' ? 'اقتراحات التحسين' : 'Improvement Suggestions'}
                  </h4>
                  {suggestions.map((suggestion, index) => {
                    const IconComponent = getImprovementTypeIcon(suggestion.improvementType);
                    return (
                      <Card key={index} className="border-l-4 border-blue-500">
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <IconComponent className="h-4 w-4 text-blue-600" />
                              <Badge className={getImprovementTypeColor(suggestion.improvementType)}>
                                {suggestion.improvementType}
                              </Badge>
                              <span className="text-sm text-gray-600">
                                {Math.round(suggestion.confidenceScore * 100)}% {language === 'ar' ? 'ثقة' : 'confidence'}
                              </span>
                            </div>
                            <Button 
                              size="sm" 
                              onClick={() => applySuggestion(suggestion)}
                            >
                              {language === 'ar' ? 'تطبيق' : 'Apply'}
                            </Button>
                          </div>
                          
                          <div className="space-y-3">
                            <div>
                              <label className="text-sm font-medium text-gray-600">
                                {language === 'ar' ? 'النص الأصلي:' : 'Original:'}
                              </label>
                              <p className="text-sm bg-red-50 p-2 rounded mt-1">
                                {suggestion.originalText}
                              </p>
                            </div>
                            
                            <div>
                              <label className="text-sm font-medium text-gray-600">
                                {language === 'ar' ? 'النص المحسن:' : 'Improved:'}
                              </label>
                              <p className="text-sm bg-green-50 p-2 rounded mt-1">
                                {suggestion.suggestedText}
                              </p>
                            </div>
                            
                            <div>
                              <label className="text-sm font-medium text-gray-600">
                                {language === 'ar' ? 'السبب:' : 'Reasoning:'}
                              </label>
                              <p className="text-sm text-gray-700 mt-1">
                                {suggestion.reasoning}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Job Match Tab */}
        <TabsContent value="job-match" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                {language === 'ar' ? 'محلل التوافق الوظيفي' : 'Job Match Analyzer'}
              </CardTitle>
              <CardDescription>
                {language === 'ar' 
                  ? 'اكتشف مدى توافق سيرتك الذاتية مع الوظيفة المستهدفة'
                  : 'Discover how well your resume matches your target job'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'ar' ? 'وصف الوظيفة' : 'Job Description'}
                </label>
                <Textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder={language === 'ar' 
                    ? 'الصق وصف الوظيفة هنا...'
                    : 'Paste job description here...'
                  }
                  rows={6}
                />
              </div>

              <Button 
                onClick={handleJobMatch}
                disabled={jobMatchMutation.isPending}
                className="w-full"
              >
                {jobMatchMutation.isPending ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Target className="h-4 w-4 mr-2" />
                )}
                {language === 'ar' ? 'تحليل التوافق' : 'Analyze Job Match'}
              </Button>

              {/* Job Match Results */}
              {jobMatchData && (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      {jobMatchData.score}%
                    </div>
                    <p className="text-gray-600">
                      {language === 'ar' ? 'نسبة التوافق' : 'Match Score'}
                    </p>
                    <Progress value={jobMatchData.score} className="mt-2" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-green-200">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          {language === 'ar' ? 'نقاط القوة' : 'Strengths'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-1">
                          {jobMatchData.strengths.map((strength, index) => (
                            <li key={index} className="text-sm text-green-700 flex items-start gap-2">
                              <span className="text-green-500 mt-1">•</span>
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="border-red-200">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg text-red-800 flex items-center gap-2">
                          <XCircle className="h-5 w-5" />
                          {language === 'ar' ? 'الفجوات' : 'Gaps'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-1">
                          {jobMatchData.gaps.map((gap, index) => (
                            <li key={index} className="text-sm text-red-700 flex items-start gap-2">
                              <span className="text-red-500 mt-1">•</span>
                              {gap}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-blue-200">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg text-blue-800 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5" />
                        {language === 'ar' ? 'التوصيات' : 'Recommendations'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {jobMatchData.recommendations.map((recommendation, index) => (
                          <li key={index} className="text-sm text-blue-700 flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            {recommendation}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Keywords Tab */}
        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-purple-600" />
                {language === 'ar' ? 'مولد الكلمات المفتاحية' : 'Keywords Generator'}
              </CardTitle>
              <CardDescription>
                {language === 'ar' 
                  ? 'احصل على الكلمات المفتاحية المهمة لمجالك الوظيفي'
                  : 'Get important keywords for your professional field'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={handleGenerateKeywords}
                disabled={keywordsMutation.isPending}
                className="w-full"
              >
                {keywordsMutation.isPending ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Search className="h-4 w-4 mr-2" />
                )}
                {language === 'ar' ? 'توليد الكلمات المفتاحية' : 'Generate Keywords'}
              </Button>

              {/* Keywords Results */}
              {keywords.length > 0 && (
                <div>
                  <h4 className="font-semibold text-lg mb-3">
                    {language === 'ar' ? 'الكلمات المفتاحية المقترحة' : 'Suggested Keywords'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {keywords.map((keyword, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="text-sm cursor-pointer hover:bg-blue-100"
                        onClick={() => {
                          navigator.clipboard.writeText(keyword);
                          toast({
                            title: language === 'ar' ? 'تم النسخ' : 'Copied',
                            description: language === 'ar' 
                              ? 'تم نسخ الكلمة المفتاحية'
                              : 'Keyword copied to clipboard'
                          });
                        }}
                      >
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    {language === 'ar' 
                      ? 'انقر على أي كلمة لنسخها'
                      : 'Click on any keyword to copy it'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default AIOptimizerPanel;