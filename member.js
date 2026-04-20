function skillsMember(name, skills) {
  return {
    name,
    skills,
    addSkill(skill) {
      this.skills.push(skill);
    },
    getSkills() {
      return this.skills;
    },
  };
}
