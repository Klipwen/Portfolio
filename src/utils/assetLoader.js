// Finds image files by naming convention so components never hard-code paths.
//   tools     -> src/assets/tools/logo-<key>.(png|svg)
//   projects  -> src/assets/projects/project-<key>.(png|jpg|jpeg|webp)
//   expertise -> src/assets/expertise/expertise-<key>.(png|jpg|jpeg|webp)
//   portrait  -> src/assets/personal/profile-portrait.(png|jpg|jpeg|webp)
// A missing file returns null and the component shows a placeholder instead.

const toolFiles = import.meta.glob('../assets/tools/*.{png,svg,webp}', {
  eager: true,
  import: 'default',
});
const projectFiles = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});
const expertiseFiles = import.meta.glob('../assets/expertise/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});
const credentialFiles = import.meta.glob('../assets/credentials/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});
const personalFiles = import.meta.glob('../assets/personal/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const findByPrefix = (files, prefix) => {
  const match = Object.keys(files).find((path) => {
    const fileName = path.split('/').pop();
    return fileName.startsWith(`${prefix}.`);
  });
  return match ? files[match] : null;
};

export const getToolLogo = (key) => findByPrefix(toolFiles, `logo-${key}`);
export const getProjectImage = (key) => findByPrefix(projectFiles, `project-${key}`);
export const getExpertiseImage = (key) => findByPrefix(expertiseFiles, `expertise-${key}`);
export const getCredentialImage = (key) => findByPrefix(credentialFiles, `credential-${key}`);
export const getPortrait = () => findByPrefix(personalFiles, 'profile-portrait');
