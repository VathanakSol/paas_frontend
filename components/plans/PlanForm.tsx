"use client";

import React, { useState } from "react";
import { useCreatePlanMutation } from "@/lib/api/planApi";
import { PlanCreateRequest } from "@/lib/types/plan";

export default function PlanForm() {
  const [createPlan, { isLoading, error }] = useCreatePlanMutation();
  const [formData, setFormData] = useState<PlanCreateRequest>({
    name: "",
    description: "",
    monthly_price: 0,
    yearly_price: 0,
    max_projects: 1,
    max_deployments_per_month: 10,
    max_build_minutes_per_month: 100,
    max_bandwidth_gb_per_month: 10,
    max_storage_gb: 1,
    max_databases: 1,
    max_team_members: 1,
    custom_domains_included: 0,
    ssl_certificates_included: false,
    priority_support: false,
    is_active: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createPlan(formData).unwrap();
      // Reset form
      setFormData({
        name: "",
        description: "",
        monthly_price: 0,
        yearly_price: 0,
        max_projects: 1,
        max_deployments_per_month: 10,
        max_build_minutes_per_month: 100,
        max_bandwidth_gb_per_month: 10,
        max_storage_gb: 1,
        max_databases: 1,
        max_team_members: 1,
        custom_domains_included: 0,
        ssl_certificates_included: false,
        priority_support: false,
        is_active: true,
      });
    } catch (err) {
      console.error("Failed to create plan:", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked 
              : type === 'number' ? parseFloat(value) || 0 
              : value
    }));
  };

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl mb-6">Create New Plan</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Plan Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Monthly Price ($)</span>
              </label>
              <input
                type="number"
                name="monthly_price"
                value={formData.monthly_price}
                onChange={handleChange}
                className="input input-bordered"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text">Description</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="textarea textarea-bordered"
                rows={3}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Yearly Price ($)</span>
              </label>
              <input
                type="number"
                name="yearly_price"
                value={formData.yearly_price}
                onChange={handleChange}
                className="input input-bordered"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Projects</span>
              </label>
              <input
                type="number"
                name="max_projects"
                value={formData.max_projects}
                onChange={handleChange}
                className="input input-bordered"
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Deployments/Month</span>
              </label>
              <input
                type="number"
                name="max_deployments_per_month"
                value={formData.max_deployments_per_month}
                onChange={handleChange}
                className="input input-bordered"
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Build Minutes/Month</span>
              </label>
              <input
                type="number"
                name="max_build_minutes_per_month"
                value={formData.max_build_minutes_per_month}
                onChange={handleChange}
                className="input input-bordered"
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Bandwidth (GB/Month)</span>
              </label>
              <input
                type="number"
                name="max_bandwidth_gb_per_month"
                value={formData.max_bandwidth_gb_per_month}
                onChange={handleChange}
                className="input input-bordered"
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Storage (GB)</span>
              </label>
              <input
                type="number"
                name="max_storage_gb"
                value={formData.max_storage_gb}
                onChange={handleChange}
                className="input input-bordered"
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Databases</span>
              </label>
              <input
                type="number"
                name="max_databases"
                value={formData.max_databases}
                onChange={handleChange}
                className="input input-bordered"
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Team Members</span>
              </label>
              <input
                type="number"
                name="max_team_members"
                value={formData.max_team_members}
                onChange={handleChange}
                className="input input-bordered"
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Custom Domains Included</span>
              </label>
              <input
                type="number"
                name="custom_domains_included"
                value={formData.custom_domains_included}
                onChange={handleChange}
                className="input input-bordered"
                min="0"
                required
              />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text mr-2">SSL Certificates Included</span>
                <input
                  type="checkbox"
                  name="ssl_certificates_included"
                  checked={formData.ssl_certificates_included}
                  onChange={handleChange}
                  className="checkbox"
                />
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text mr-2">Priority Support</span>
                <input
                  type="checkbox"
                  name="priority_support"
                  checked={formData.priority_support}
                  onChange={handleChange}
                  className="checkbox"
                />
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text mr-2">Active</span>
                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                  className="checkbox"
                />
              </label>
            </div>
          </div>

          {error && (
            <div className="alert alert-error">
              <span>Failed to create plan. Please try again.</span>
            </div>
          )}

          <div className="card-actions justify-end">
            <button 
              type="submit" 
              className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? 'Creating...' : 'Create Plan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}