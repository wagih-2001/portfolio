export function imageUrl(image) {
  if (typeof image === 'string') {
    return image.startsWith('/') || isSafeHttpUrl(image) ? image : '';
  }
  const url = image?.secure_url || image?.url || '';
  return isSafeHttpUrl(url) ? url : '';
}

export function resumeUrl(resume) {
  const url = (
    resume?.file?.secure_url ||
    resume?.secure_url ||
    resume?.url ||
    resume?.fileUrl ||
    ''
  );
  return isSafeHttpUrl(url) ? url : '';
}

export function safeExternalUrl(value) {
  return isSafeHttpUrl(value) ? value : '';
}

function isSafeHttpUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const protocol = new URL(value).protocol;
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}
