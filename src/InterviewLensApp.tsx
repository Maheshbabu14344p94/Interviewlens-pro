import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { colors } from './constants/colors';
import { interviewCategories } from './constants/questions';
import { analyzeInterviewSession } from './services/geminiService';
import { getSavedSessions, saveSession } from './storage/sessionStorage';
import { AnalysisReportScreen } from './screens/AnalysisReportScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { CategorySelectionScreen } from './screens/CategorySelectionScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { HomeScreen } from './screens/HomeScreen';
import { InterviewSessionScreen } from './screens/InterviewSessionScreen';
import { AppScreen, InterviewCategory, InterviewSession } from './types/interview';
import { calculateDashboardMetrics } from './utils/analyticsHelper';

const createEmptyAnswers = (category: InterviewCategory | null): string[] =>
  category ? Array.from({ length: category.questions.length }, () => '') : [];

export default function InterviewLensApp() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [sessions, setSessions] = useState<InterviewSession[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<InterviewCategory | null>(null);
  const [draftAnswers, setDraftAnswers] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [activeSession, setActiveSession] = useState<InterviewSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const bootstrap = async () => {
      const storedSessions = await getSavedSessions();
      setSessions(storedSessions);
      setLoading(false);
    };

    bootstrap();
  }, []);

  const metrics = useMemo(() => calculateDashboardMetrics(sessions), [sessions]);

  const openInterview = (category: InterviewCategory) => {
    setSelectedCategory(category);
    setDraftAnswers(createEmptyAnswers(category));
    setCurrentQuestionIndex(0);
    setScreen('interview');
  };

  const startNewInterview = () => {
    setSelectedCategory(null);
    setDraftAnswers([]);
    setCurrentQuestionIndex(0);
    setScreen('categories');
  };

  const updateAnswer = (text: string) => {
    setDraftAnswers((currentAnswers) => {
      const nextAnswers = [...currentAnswers];
      nextAnswers[currentQuestionIndex] = text;
      return nextAnswers;
    });
  };

  const submitInterview = async () => {
    if (!selectedCategory) {
      return;
    }

    setSubmitting(true);

    try {
      const report = await analyzeInterviewSession(
        selectedCategory.title,
        selectedCategory.questions,
        draftAnswers
      );

      const session: InterviewSession = {
        id: `${selectedCategory.id}-${Date.now()}`,
        categoryId: selectedCategory.id,
        categoryName: selectedCategory.title,
        createdAt: new Date().toISOString(),
        questions: selectedCategory.questions,
        answers: draftAnswers,
        ...report,
      };

      const updatedSessions = await saveSession(session);
      setSessions(updatedSessions);
      setActiveSession(session);
      setScreen('analysis');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color={colors.secondary} />
        <Text style={styles.loadingText}>Loading InterviewLens Pro...</Text>
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />

      {screen === 'home' && (
        <HomeScreen
          metrics={metrics}
          featuredCategories={interviewCategories.slice(0, 3)}
          onStartInterview={startNewInterview}
          onOpenHistory={() => setScreen('history')}
          onOpenAnalytics={() => setScreen('analytics')}
        />
      )}

      {screen === 'categories' && (
        <CategorySelectionScreen
          categories={interviewCategories}
          onBack={() => setScreen('home')}
          onSelectCategory={openInterview}
        />
      )}

      {screen === 'interview' && selectedCategory && (
        <InterviewSessionScreen
          category={selectedCategory}
          answers={draftAnswers}
          currentIndex={currentQuestionIndex}
          isSubmitting={submitting}
          onBack={() => setScreen('categories')}
          onChangeAnswer={updateAnswer}
          onPrevious={() => setCurrentQuestionIndex((index) => Math.max(0, index - 1))}
          onNext={() =>
            setCurrentQuestionIndex((index) =>
              Math.min(selectedCategory.questions.length - 1, index + 1)
            )
          }
          onSubmit={submitInterview}
        />
      )}

      {screen === 'analysis' && activeSession && (
        <AnalysisReportScreen
          session={activeSession}
          onBackHome={() => setScreen('home')}
          onOpenAnalytics={() => setScreen('analytics')}
        />
      )}

      {screen === 'history' && (
        <HistoryScreen
          sessions={sessions}
          onBack={() => setScreen('home')}
          onOpenSession={(session) => {
            setActiveSession(session);
            setScreen('analysis');
          }}
        />
      )}

      {screen === 'analytics' && (
        <AnalyticsScreen metrics={metrics} onBack={() => setScreen('home')} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
});
