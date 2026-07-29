import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ProfilePage } from '../pages/ProfilePage';
import { NewAnalysisPage } from '../pages/NewAnalysisPage';
import { RecommendationPage } from '../pages/RecommendationPage';
import { CropDetailsPage } from '../pages/CropDetailsPage';
import { AnalysisHistoryPage } from '../pages/AnalysisHistoryPage';
import { ProtectedRoute } from './ProtectedRoute';

export const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path="/analysis/new" element={<NewAnalysisPage />} />
          <Route path="/recommendation" element={<RecommendationPage />} />
          <Route path="/crop-details" element={<CropDetailsPage />} />
          <Route path="/history" element={<AnalysisHistoryPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};
