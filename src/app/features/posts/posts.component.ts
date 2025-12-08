import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-posts',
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
              <a routerLink="/community" class="text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Community</a>
              <a routerLink="/dashboard" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
            </div>
          </div>
        </div>
      </nav>
      
      <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex justify-between items-center mb-6">
          <h1 class="text-3xl font-bold text-gray-900">Community Posts</h1>
          <button class="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700">
            New Post
          </button>
        </div>
        
        <div class="space-y-4">
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                  U
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900 mb-2">Sample Post Title</h3>
                <p class="text-gray-600 mb-4">This is a sample post content. Users can share their thoughts and questions here.</p>
                <div class="flex space-x-4 text-sm text-gray-500">
                  <button class="hover:text-primary-600">Like</button>
                  <button class="hover:text-primary-600">Comment</button>
                  <button class="hover:text-primary-600">Share</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: []
})
export class PostsComponent {}
