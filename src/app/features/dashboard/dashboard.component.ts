import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16 items-center">
            <a routerLink="/" class="text-2xl font-bold text-primary-600">NoteBridge</a>
            <div class="flex space-x-4">
              <a routerLink="/materials" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Materials</a>
              <a routerLink="/groups" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Groups</a>
              <a routerLink="/community" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Community</a>
              <a routerLink="/dashboard" class="text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
            </div>
          </div>
        </div>
      </nav>
      
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">My Materials</h3>
            <p class="text-3xl font-bold text-primary-600">0</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">My Groups</h3>
            <p class="text-3xl font-bold text-primary-600">0</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">My Posts</h3>
            <p class="text-3xl font-bold text-primary-600">0</p>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <p class="text-gray-600">No recent activity</p>
        </div>
      </main>
    </div>
  `,
  styles: []
})
export class DashboardComponent {}
