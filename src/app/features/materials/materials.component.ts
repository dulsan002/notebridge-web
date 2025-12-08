import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-materials',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16 items-center">
            <a routerLink="/" class="text-2xl font-bold text-primary-600">NoteBridge</a>
            <div class="flex space-x-4">
              <a routerLink="/materials" class="text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Materials</a>
              <a routerLink="/groups" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Groups</a>
              <a routerLink="/community" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Community</a>
              <a routerLink="/dashboard" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
            </div>
          </div>
        </div>
      </nav>
      
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex justify-between items-center mb-6">
          <h1 class="text-3xl font-bold text-gray-900">Study Materials</h1>
          <button class="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700">
            Upload Material
          </button>
        </div>
        
        <div class="bg-white rounded-lg shadow p-4 mb-6">
          <input type="text" placeholder="Search materials..." class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500">
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Sample Material 1</h3>
            <p class="text-gray-600 text-sm mb-4">Description of the study material</p>
            <div class="flex justify-between items-center">
              <span class="text-xs text-gray-500">PDF • 2.5 MB</span>
              <button class="text-primary-600 hover:text-primary-700 text-sm font-medium">View</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: []
})
export class MaterialsComponent {}
