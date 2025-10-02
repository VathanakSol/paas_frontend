'use client';

import { useState } from 'react';
import { useGetAllUserTeamsQuery, useDeleteUserTeamMutation } from '@/lib/api/userTeamApi';
import { useGetAllUsersQuery } from '@/lib/api/userApi';
import { useGetMyTeamsQuery } from '@/lib/api/teamApi';
import { UserTeam, TeamRole } from '@/lib/types/userTeam';
import UserTeamForm from './UserTeamForm';
import { PlusIcon, TrashIcon, UsersIcon, PencilIcon } from '@/components/icons/Icons';

export default function UserTeamList() {
  const { data: userTeamsResponse, isLoading, error, refetch } = useGetAllUserTeamsQuery();
  const { data: users } = useGetAllUsersQuery();
  const { data: teamsResponse } = useGetMyTeamsQuery();
  const [deleteUserTeam] = useDeleteUserTeamMutation();
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUserTeam, setEditingUserTeam] = useState<UserTeam | null>(null);

  const userTeams = userTeamsResponse?.data || [];
  const teams = teamsResponse?.data || [];

  // Create lookup maps for better performance
  const userMap = new Map(users?.map(user => [user.id, user]) || []);
  const teamMap = new Map(teams?.map(team => [team.id, team]) || []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to remove this user from the team?')) {
      try {
        await deleteUserTeam(id).unwrap();
        refetch();
      } catch (error) {
        console.error('Failed to delete user team:', error);
      }
    }
  };

  const getRoleBadgeColor = (role: TeamRole) => {
    switch (role) {
      case TeamRole.ADMIN:
        return 'bg-purple-100 text-purple-800';
      case TeamRole.MEMBER:
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <p className="text-red-800">Failed to load user teams. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Team Memberships</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Add User to Team
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Add User to Team</h3>
          <UserTeamForm
            onSuccess={() => {
              setShowCreateForm(false);
              refetch();
            }}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {editingUserTeam && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Team Membership</h3>
          <UserTeamForm
            userTeam={editingUserTeam}
            onSuccess={() => {
              setEditingUserTeam(null);
              refetch();
            }}
            onCancel={() => setEditingUserTeam(null)}
          />
        </div>
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {userTeams.map((userTeam) => {
            const user = userMap.get(userTeam.user_id);
            const team = teamMap.get(userTeam.team_id);
            
            return (
              <li key={userTeam.id}>
                <div className="px-4 py-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <UsersIcon className="h-5 w-5 text-gray-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center space-x-2">
                        <div className="text-sm font-medium text-gray-900">
                          {user ? `${user.first_name} ${user.last_name}` : 'Unknown User'}
                        </div>
                        <span className="text-gray-500">in</span>
                        <div className="text-sm font-medium text-blue-600">
                          {team ? team.name : 'Unknown Team'}
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(userTeam.role)}`}>
                          {userTeam.role}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500">
                        @{user?.username || 'unknown'} • {team?.slug || 'unknown-team'}
                      </div>
                      <div className="text-xs text-gray-400">
                        Joined: {new Date(userTeam.joined_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setEditingUserTeam(userTeam)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(userTeam.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {userTeams.length === 0 && (
        <div className="text-center py-12">
          <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No team memberships</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding users to teams.</p>
        </div>
      )}
    </div>
  );
}