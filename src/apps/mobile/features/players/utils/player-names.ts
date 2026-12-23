// "Lucas Moreira" → "L. Moreira"
export const getShortName = (name: string) => {
  const parts = name.trim().split(/\s+/);
  return parts.length > 1
    ? `${parts[0][0]}. ${parts.slice(1).join(' ')}`
    : name;
};

// "Thijs van Dam" → "van Dam"
export const getSurname = (name: string) => {
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? parts.slice(1).join(' ') : name;
};
