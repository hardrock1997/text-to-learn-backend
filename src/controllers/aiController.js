
import {
  createCourseInstance,
  createModuleInstance,
  createLessonInstance,
  getCourseObjectFromCourse,
  getModuleObjectFromCourse,
  updateCourseWithModules,
  getLessonsForDBFromModuleIds,
  groupLessonIdsByModuleIds,
  updateEachModuleByItsLessons,
  getModuleIdsAndLessonsFromCourse,
} from "../utils/utils.js";

import {generteAIResponse} from "../services/ai_agent.js"

export const generateCourse = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    const ai_response = await generteAIResponse(prompt);
    const course = JSON.parse(ai_response.output_text);

    const courseObject = getCourseObjectFromCourse(course, req.user.email);
    const savedCourse = await createCourseInstance(courseObject);

    const modulesObject = getModuleObjectFromCourse(course, savedCourse);
    const savedModules = await createModuleInstance(modulesObject);

    const updatedCourse = await updateCourseWithModules(savedModules, savedCourse);

    const moduleIdsAndLessons = getModuleIdsAndLessonsFromCourse(
      course,
      savedModules
    );
    const lessonsFlat = getLessonsForDBFromModuleIds(moduleIdsAndLessons);
    const createdLessons = await createLessonInstance(lessonsFlat);
    const lessonsByModule = groupLessonIdsByModuleIds(createdLessons);

    await updateEachModuleByItsLessons(lessonsByModule);

    res.json(updatedCourse);
  } catch (error) {
    next(error);
  }
}