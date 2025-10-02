'use client';

import { useState } from 'react';
import { useCreateUserTeamMutation, useUpdateUserTeamMutation } from '@/lib/api/userTeamApi';
import { useGetAllUsersQuery } from '@/lib/api/userApi';
import { useGetMyTeamsQuery } from '@/lib/api/teamApi';
import { UserTeam, UserTeamCreate, UserTeamUpdate, TeamRole } from '@/lib/types/userTeam';

interface UserTeamFormProps {
  userTeam?: UserTeam;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function UserTeamForm({ userTeam, onSuccess, onCancel }: UserTeamFormProps) {
  const [createUserTeam, { isLoading: isCreating }] = useCreateUserTeamMutation();
  const [updateUserTeam, { isLoading: isUpdating }] = useUpdateUserTeamMutation();
  const { data: users } = useGetAllUsersQuery();
  const { data: teamsResponse } = useGetMyTeamsQuery();
  
  const teams = teamsResponse?.data || [];
  
  const [formData, setFormData] = useState({
    user_id: userTeam?.user_id || '',
    team_id: userTeam?.team_id || '',
    role: userTeam?.role || TeamRole.MEMBER,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.user_id) {
      newErrors.user_id = 'Please select a user';
    }
    
    if (!formData.team_id) {
      newErrors.team_id = 'Please select a team';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      if (userTeam) {
        // Update existing user team
        const updateData: UserTeamUpdate = {};
        if (formData.user_id !== userTeam.user_id) updateData.user_id = formData.user_id;
        if (formData.team_id !== userTeam.team_id) updateData.team_id = formData.team_id;
        if (formData.role !== userTeam.role) updateData.role = formData.role;
        
        if (Object.keys(updateData).length > 0) {
          await updateUserTeam({ id: userTeam.id, data: updateData }).unwrap();
        }
      } else {
        // Create new user team
        const createData: UserTeamCreate = {
          user_id: formData.user_id,
          team_id: formData.team_id,
          role: formData.role,
        };
        await createUserTeam(createData).unwrap();
      }
      
      onSuccess();
    } catch (error: any) {
      console.error('Failed to save user team:', error);
      if (error.data?.detail) {
        setErrors({ submit: error.data.detail });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.submit && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-sm text-red-800">{errors.submit}</p>
        </div>
      )}

      <div>
        <label htmlFor="user_id" className="block text-sm font-medium text-gray-700">
          User
        </label>
        <select
          id="user_id"
          value={formData.user_id}
          onChange={(e) => setFormData(prev => ({ ...prev, user_id: e.target.value }))}
          className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${
            errors.user_id ? 'border-red-300' : ''
          }`}
          disabled={!!userTeam} // Disable when editing
        >
          <option value="">Select a user</option>
          {users?.map((user) => (
            <option key={user.id} value={user.id}>
              {user.first_name} {user.last_name} (@{user.username})
            </option>
          ))}
        </select>
        {errors.user_id && <p className="mt-1 text-sm text-red-600">{errors.user_id}</p>}
      </div>

      <div>
        <label htmlFor="team_id" className="block text-sm font-medium text-gray-700">
          Team
        </label>
        <select
          id="team_id"
          value={formData.team_id}
          onChange={(e) => setFormData(prev => ({ ...prev, team_id: e.target.value }))}
          className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${
            errors.team_id ? 'border-red-300' : ''
          }`}
          disabled={!!userTeam} // Disable when editing
        >
          <option value="">Select a team</option>
          {teams.map((team) => (
            <option key={team.id} value={team.id}>
              {team.name} (@{team.slug})
            </option>
          ))}
        </select>
        {errors.team_id && <p className="mt-1 text-sm text-red-600">{errors.team_id}</p>}
      </div>

      <div>
        <label htmlFor="role" className="block text-sm font-medium text-gray-700">
          Role
        </label>
        <select
          id="role"
          value={formData.role}
          onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as TeamRole }))}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        >
          <option value={TeamRole.MEMBER}>Member</option>
          <option value={TeamRole.ADMIN}>Admin</option>
        </select>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isCreating || isUpdating}
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isCreating || isUpdating ? 'Saving...' : userTeam ? 'Update Membership' : 'Add to Team'}
        </button>
      </div>
    </form>
  );
}