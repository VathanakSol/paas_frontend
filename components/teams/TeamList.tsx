'use client';

import { useState } from 'react';
import { useGetMyTeamsQuery, useDeleteTeamMutation } from '@/lib/api/teamApi';
import { Team } from '@/lib/types/team';
import TeamForm from './TeamForm';
import { PlusIcon, PencilIcon, TrashIcon, UsersIcon } from '@/components/icons/Icons';

export default function TeamList() {
  const { data: teamsResponse, isLoading, error, refetch } = useGetMyTeamsQuery();
  const [deleteTeam] = useDeleteTeamMutation();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);

  const teams = teamsResponse?.data || [];

  const handleDelete = async (slug: string) => {
    if (confirm('Are you sure you want to delete this team?')) {
      try {
        await deleteTeam(slug).unwrap();
        refetch();
      } catch (error) {
        console.error('Failed to delete team:', error);
      }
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
        <p className="text-red-800">Failed to load teams. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Teams</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Create Team
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Team</h3>
          <TeamForm
            onSuccess={() => {
              setShowCreateForm(false);
              refetch();
            }}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {editingTeam && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Team</h3>
          <TeamForm
            team={editingTeam}
            onSuccess={() => {
              setEditingTeam(null);
              refetch();
            }}
            onCancel={() => setEditingTeam(null)}
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <div key={team.id} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {team.avatar_url ? (
                    <img className="h-12 w-12 rounded-full" src={team.avatar_url} alt={team.name} />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
                      <UsersIcon className="h-6 w-6 text-gray-600" />
                    </div>
                  )}
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-medium text-gray-900">{team.name}</h3>
                  <p className="text-sm text-gray-500">@{team.slug}</p>
                </div>
              </div>
              
              <div className="mt-4">
                <p className="text-sm text-gray-600">{team.description}</p>
              </div>
              
              <div className="mt-4 flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Owner: {team.owner_username}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setEditingTeam(team)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(team.slug)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="mt-2 text-xs text-gray-400">
                Created: {new Date(team.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {teams.length === 0 && (
        <div className="text-center py-12">
          <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No teams</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating a new team.</p>
        </div>
      )}
    </div>
  );
}