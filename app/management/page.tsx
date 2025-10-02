'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import TeamList from '@/components/teams/TeamList';
import UserList from '@/components/users/UserList';
import UserTeamList from '@/components/user-teams/UserTeamList';
import { 
  UsersIcon, 
  UserGroupIcon, 
  Cog6ToothIcon 
} from '@/components/icons/Icons';

type TabType = 'teams' | 'users' | 'memberships';

export default function ManagementPage() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabType>('teams');

  useEffect(() => {
    const tab = searchParams.get('tab') as TabType;
    if (tab && ['teams', 'users', 'memberships'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <p className="text-gray-500">Please log in to access the management dashboard.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    {
      id: 'teams' as TabType,
      name: 'Teams',
      icon: UserGroupIcon,
      description: 'Manage teams and their settings'
    },
    {
      id: 'users' as TabType,
      name: 'Users',
      icon: UsersIcon,
      description: 'Manage user accounts'
    },
    {
      id: 'memberships' as TabType,
      name: 'Team Memberships',
      icon: Cog6ToothIcon,
      description: 'Manage user-team relationships'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'teams':
        return <TeamList />;
      case 'users':
        return <UserList />;
      case 'memberships':
        return <UserTeamList />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Management Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Manage teams, users, and their relationships in your organization.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon
                    className={`mr-2 h-5 w-5 ${
                      activeTab === tab.id
                        ? 'text-blue-500'
                        : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Description */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            {tabs.find(tab => tab.id === activeTab)?.description}
          </p>
        </div>

        {/* Tab Content */}
        <div className="bg-gray-50 rounded-lg p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}