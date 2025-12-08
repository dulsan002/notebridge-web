import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16 items-center">
            <a routerLink="/" class="text-2xl font-bold text-primary-600">NoteBridge Admin</a>
            <div class="flex space-x-4">
              <a routerLink="/dashboard" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
              <a routerLink="/admin" class="text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Admin</a>
            </div>
          </div>
        </div>
      </nav>
      
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Admin Panel</h1>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-sm font-medium text-gray-500 mb-2">Total Users</h3>
            <p class="text-3xl font-bold text-gray-900">0</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-sm font-medium text-gray-500 mb-2">Total Materials</h3>
            <p class="text-3xl font-bold text-gray-900">0</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-sm font-medium text-gray-500 mb-2">Total Groups</h3>
            <p class="text-3xl font-bold text-gray-900">0</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-sm font-medium text-gray-500 mb-2">Total Posts</h3>
            <p class="text-3xl font-bold text-gray-900">0</p>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow">
          <div class="px-6 py-4 border-b border-gray-200">
            <h2 class="text-xl font-bold text-gray-900">Management</h2>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <button class="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md transition">
                Manage Users
              </button>
              <button class="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md transition">
                Manage Materials
              </button>
              <button class="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md transition">
                Manage Groups
              </button>
              <button class="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md transition">
                Manage Posts
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: []
})
export class AdminComponent {}
