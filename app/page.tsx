"use client";

import { useState, useEffect } from "react";
import {
  Youtube,
  Instagram,
  BookOpen,
  Plus,
  Trash2,
  ExternalLink,
  Search,
  Filter,
  Grid,
  List,
} from "lucide-react";

type ResourceType = "youtube" | "instagram" | "article" | "other";

interface Resource {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  category: string;
  description: string;
  addedAt: Date;
}

const STORAGE_KEY = "knowledge-hub-resources";

export default function Home() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isAddingResource, setIsAddingResource] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [newResource, setNewResource] = useState({
    title: "",
    url: "",
    type: "youtube" as ResourceType,
    category: "",
    description: "",
  });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      setResources(
        parsed.map((r: Resource) => ({
          ...r,
          addedAt: new Date(r.addedAt),
        }))
      );
    } else {
      const defaultResources: Resource[] = [
        {
          id: "1",
          title: "Next.js 14 Tutorial",
          url: "https://www.youtube.com/watch?v=wm5gMKuwSYk",
          type: "youtube",
          category: "Development",
          description: "Complete Next.js 14 tutorial covering app router and server components",
          addedAt: new Date(),
        },
        {
          id: "2",
          title: "React Best Practices",
          url: "https://www.youtube.com/watch?v=Tn6-PIqc4UM",
          type: "youtube",
          category: "Development",
          description: "Essential React patterns and best practices for production apps",
          addedAt: new Date(),
        },
        {
          id: "3",
          title: "UI/UX Design Tips",
          url: "https://www.instagram.com/p/example",
          type: "instagram",
          category: "Design",
          description: "Instagram carousel with modern UI design principles",
          addedAt: new Date(),
        },
      ];
      setResources(defaultResources);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultResources));
    }
  }, []);

  const saveResources = (updatedResources: Resource[]) => {
    setResources(updatedResources);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedResources));
  };

  const addResource = () => {
    if (!newResource.title || !newResource.url) return;

    const resource: Resource = {
      id: Date.now().toString(),
      ...newResource,
      addedAt: new Date(),
    };

    saveResources([...resources, resource]);
    setNewResource({
      title: "",
      url: "",
      type: "youtube",
      category: "",
      description: "",
    });
    setIsAddingResource(false);
  };

  const deleteResource = (id: string) => {
    saveResources(resources.filter((r) => r.id !== id));
  };

  const categories = Array.from(
    new Set(resources.map((r) => r.category).filter(Boolean))
  );

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getIcon = (type: ResourceType) => {
    switch (type) {
      case "youtube":
        return <Youtube className="w-5 h-5 text-red-500" />;
      case "instagram":
        return <Instagram className="w-5 h-5 text-pink-500" />;
      case "article":
        return <BookOpen className="w-5 h-5 text-blue-500" />;
      default:
        return <ExternalLink className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTypeColor = (type: ResourceType) => {
    switch (type) {
      case "youtube":
        return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400";
      case "instagram":
        return "bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400";
      case "article":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Knowledge Hub Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your centralized workflow resources and tutorials
          </p>
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white appearance-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            {/* View Toggle */}
            <div className="flex bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-l-lg ${
                  viewMode === "grid"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 dark:text-gray-400"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-r-lg ${
                  viewMode === "list"
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 dark:text-gray-400"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Add Button */}
            <button
              onClick={() => setIsAddingResource(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
            >
              <Plus className="w-5 h-5" />
              Add Resource
            </button>
          </div>
        </div>

        {/* Add Resource Form */}
        {isAddingResource && (
          <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Add New Resource
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Title"
                value={newResource.title}
                onChange={(e) =>
                  setNewResource({ ...newResource, title: e.target.value })
                }
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              />
              <input
                type="url"
                placeholder="URL"
                value={newResource.url}
                onChange={(e) =>
                  setNewResource({ ...newResource, url: e.target.value })
                }
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              />
              <select
                value={newResource.type}
                onChange={(e) =>
                  setNewResource({
                    ...newResource,
                    type: e.target.value as ResourceType,
                  })
                }
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              >
                <option value="youtube">YouTube</option>
                <option value="instagram">Instagram</option>
                <option value="article">Article</option>
                <option value="other">Other</option>
              </select>
              <input
                type="text"
                placeholder="Category"
                value={newResource.category}
                onChange={(e) =>
                  setNewResource({ ...newResource, category: e.target.value })
                }
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              />
              <textarea
                placeholder="Description"
                value={newResource.description}
                onChange={(e) =>
                  setNewResource({
                    ...newResource,
                    description: e.target.value,
                  })
                }
                className="md:col-span-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white min-h-[100px]"
              />
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={addResource}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
              >
                Save Resource
              </button>
              <button
                onClick={() => setIsAddingResource(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {resources.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Total Resources</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              {categories.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Categories</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">
              {filteredResources.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Filtered Results</div>
          </div>
        </div>

        {/* Resources */}
        {filteredResources.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No resources found. Add your first resource to get started!
            </p>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getIcon(resource.type)}
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${getTypeColor(
                          resource.type
                        )}`}
                      >
                        {resource.type}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteResource(resource.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                    {resource.title}
                  </h3>

                  {resource.category && (
                    <span className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded mb-2">
                      {resource.category}
                    </span>
                  )}

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {resource.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-500">
                      Added {resource.addedAt.toLocaleDateString()}
                    </span>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors text-sm font-medium"
                    >
                      Open
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
