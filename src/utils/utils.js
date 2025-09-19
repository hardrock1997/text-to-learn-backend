import { Course } from "../models/course.js";
import { Module } from "../models/module.js";
import {Lesson} from "../models/lesson.js"
import { User } from "../models/user.js";

export async function createCourseInstance(courseObject) {
  try {
    const course = new Course(courseObject);
    await course.save();
    console.log("✅ New course added");
    return course;
  } catch (err) {
    if (err.code === 11000) {
      throw new Error("Course with this title already exists for this user");
    }
    throw err; // rethrow other errors
  }
}

export async function createModuleInstance(modulesObject) {
    try {
        const createdModules = await Module.create(modulesObject);
        console.log("New modules added")
        return createdModules
    }
    catch(error) {
        throw error
    }
}

export async function createLessonInstance(lessonsObject) {
  try {
    const createdLessons = await Lesson.insertMany(lessonsObject)
    console.log("New lessons created")
    return createdLessons
  }
  catch(error) {
    throw error
  }
}


export function getCourseObjectFromCourse(course,user) {
    const courseObject={
    title:course.title,
    description:course.description,
    tags:course.tags,
    creator:user
  }
  return courseObject
}

export function getModuleObjectFromCourse(course,savedCourse) {
   const modulesObject = course.modules.map((module)=>{
    return {
      title:module.title,
      course:savedCourse._id
    }
  })
  return modulesObject
}

export async function updateCourseWithModules(savedModules, savedCourse) {
  try {

  const moduleIds = savedModules.map(module=>module._id)
  const courseId=savedCourse._id
  const updatedCourse = await Course.findByIdAndUpdate(
  courseId,
  { $set: { modules: moduleIds } }, // replace modules array
  { new: true } // return updated doc
);
return updatedCourse
  }
  catch(error) {
    throw error
  }
}

export function getModuleIds(savedModules) {
   const moduleIds = savedModules.map(module=>module._id)
   return moduleIds
}

export function getModuleIdsAndLessonsFromCourse(course, savedModules) {
  const moduleIds = getModuleIds(savedModules)
  const moduleIdsAndLessons = course.modules.map((module,index)=>{
  return {
    moduleId:moduleIds[index],
    lessons:module.lessons
  }
})
return moduleIdsAndLessons
}


export function getLessonsForDBFromModuleIds(moduleIdsAndLessons) {
const lessonsFlat=moduleIdsAndLessons.map((obj)=>{
  const lessons = obj.lessons
  const moduleId=obj.moduleId
  const lessonObj = lessons.map((lesson)=>{
    return {
      title:lesson,
      module:moduleId
    }
  })
  return lessonObj
}).flat()
return lessonsFlat
}

export function groupLessonIdsByModuleIds(createdLessons) {
  const lessonsByModule = createdLessons.reduce((acc, lesson) => {
  const moduleId = lesson.module.toString();
  if (!acc[moduleId]) acc[moduleId] = [];
  acc[moduleId].push(lesson._id);
  return acc;
}, {});
return lessonsByModule
}

export async function updateEachModuleByItsLessons(lessonsByModule) {
  try {
  const updatePromises = Object.entries(lessonsByModule).map(
  async ([moduleId, lessonIds]) => {
    return Module.findByIdAndUpdate(
      moduleId,
      { $push: { lessons: { $each: lessonIds } } }, // push multiple IDs
      { new: true } // return the updated document
    );
  }
);
await Promise.all(updatePromises);
  }
  catch(error) {
    throw error
  }
}


export async function ifUserExists(userSub) {
  console.log(userSub)
  const existingUser = await User.findOne({sub:userSub})
  return existingUser
}