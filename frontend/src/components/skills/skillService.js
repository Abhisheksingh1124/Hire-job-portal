import api from "../../api";

export const fetchSkills    = ()           => api.get("/skills");
export const addSkill       = (data)       => api.post("/skills/add", data);
export const updateSkill    = (id, data)   => api.put(`/skills/update/${id}`, data);
export const deleteSkill    = (id)         => api.delete(`/skills/delete/${id}`);
