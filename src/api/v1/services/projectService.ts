import { Project } from "../models/interfaces"

let projects: Project[] = [
  {
    id: 1,
    name: "Website Redesign",
    status: "active",
    createdAt: "2025-01-10T10:00:00.000Z",
  },
  {
    id: 2,
    name: "Mobile App v2",
    status: "planning",
    createdAt: "2025-01-08T10:00:00.000Z",
  },
  {
    id: 3,
    name: "API Migration",
    status: "active",
    createdAt: "2025-01-05T10:00:00.000Z",
  },
  {
    id: 4,
    name: "Security Audit",
    status: "completed",
    createdAt: "2025-01-03T10:00:00.000Z",
  },
]

export const getProjects = () => projects

export const getProjectById = (id: number) =>
  projects.find(p => p.id === id)

export const createProject = (project: Project) => {
  projects.push(project)
  return project
}

export const updateProject = (id: number, data: Partial<Project>) => {
  const project = projects.find(p => p.id === id)
  if (!project) return null

  Object.assign(project, data)
  return project
}

export const deleteProject = (id: number) => {
  const index = projects.findIndex(p => p.id === id)

  if (index === -1) return false

  projects.splice(index, 1)
  return true
}