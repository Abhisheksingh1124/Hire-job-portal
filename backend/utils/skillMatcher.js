const calculateMatch = (userSkills, requiredSkills) => {

  const matchedSkills = requiredSkills.filter(skill =>
    userSkills.includes(skill)
  );

  const missingSkills = requiredSkills.filter(skill =>
    !userSkills.includes(skill)
  );

  const matchPercentage =
    (matchedSkills.length / requiredSkills.length) * 100;

  return {
    matchPercentage: Math.round(matchPercentage),
    matchedSkills,
    missingSkills
  };

};

module.exports = calculateMatch;