
import axiosService from "../src/api/axiosService";

// SAVE RESUME
export const saveResumeAPI = async (resumeDetails) => {
  return await axiosService('POST', '/resumes', resumeDetails);
};

// VIEW SINGLE RESUME
export const viewResumeAPI = async (resumeId) => {
  return await axiosService('GET', `/resumes/${resumeId}`, {});
};

// GET ALL RESUMES
export const getAllResumeAPI = async () => {
  return await axiosService('GET', '/resumes', {});
};

// DELETE RESUME
export const deleteResumeAPI = async (resumeId) => {
  return await axiosService('DELETE', `/resumes/${resumeId}`, {});
};

// SAVE DOWNLOAD
export const downloadResumeAPI = async (resumeDetails) => {
  return await axiosService('POST', '/downloads', resumeDetails);
};

// GET ALL DOWNLOADS
export const getAlldownloadResumesAPI = async () => {
  return await axiosService('GET', '/downloads', {});
};

// UPDATE RESUME
export const updateResumeAPI = async (resumeId, resumeDetails) => {
  return await axiosService('PUT', `/resumes/${resumeId}`, resumeDetails);
};
