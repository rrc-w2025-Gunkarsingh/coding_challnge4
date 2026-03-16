import { Request, Response } from "express"
import * as projectService from "../services/projectService"

/**
 * GET all projects
 */
export const getProjects = (req: Request, res: Response) => {
  const projects = projectService.getProjects()

  res.json({
    message: "Projects retrieved",
    count: projects.length,
    data: projects
  })
}

/**
 * GET project by id
 */
export const getProjectById = (req: Request, res: Response) => {
  const id = Number(req.params.id)

  const project = projectService.getProjectById(id)

  if (!project) {
    return res.status(404).json({
      message: "Project not found"
    })
  }

  res.json({
    message: "Project retrieved",
    data: project
  })
}

/**
 * CREATE project
 */
export const createProject = (req: Request, res: Response) => {
  const newProject = projectService.createProject({
    id: Date.now(),
    name: req.body.name,
    status: req.body.status,
    createdAt: new Date().toISOString()
  })

  res.status(201).json({
    message: "Project created",
    data: newProject
  })
}

/**
 * UPDATE project
 */
export const updateProject = (req: Request, res: Response) => {
  const id = Number(req.params.id)

  const project = projectService.updateProject(id, req.body)

  if (!project) {
    return res.status(404).json({
      message: "Project not found"
    })
  }

  res.json({
    message: "Project updated",
    data: project
  })
}

/**
 * DELETE project
 */
export const deleteProject = (req: Request, res: Response) => {
  const id = Number(req.params.id)

  const deleted = projectService.deleteProject(id)

  if (!deleted) {
    return res.status(404).json({
      message: "Project not found"
    })
  }

  res.json({
    message: "Project deleted"
  })
}

