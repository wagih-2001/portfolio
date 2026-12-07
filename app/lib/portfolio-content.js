export const apiBaseUrl = () => {
  const configured =
    process.env.PORTFOLIO_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:8000/api/v1';
  return configured.replace(/\/+$/, '');
};

export function getResumeDownloadUrl() {
  return `${apiBaseUrl()}/resume/download`;
}

async function getResource(path, collectionKey, collection = false) {
  try {
    const response = await fetch(`${apiBaseUrl()}${path}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return collectionKey ? [] : null;

    const payload = await response.json();
    const root = payload?.data ?? payload;
    if (collection) {
      if (Array.isArray(root)) return root;
      if (Array.isArray(root?.[collectionKey])) return root[collectionKey];
      if (Array.isArray(payload?.[collectionKey]))
        return payload[collectionKey];
      return [];
    }

    return root?.[collectionKey] ?? root ?? null;
  } catch {
    return collectionKey ? [] : null;
  }
}

export async function getPortfolioContent() {
  const [profile, resume, projects, skills, experience, socialLinks] =
    await Promise.all([
      getResource('/profile', 'profile'),
      getResource('/resume', 'resume'),
      getResource('/projects', 'projects', true),
      getResource('/skills', 'skills', true),
      getResource('/experience', 'experience', true),
      getResource('/social-links', 'data', true)
    ]);

  return { profile, resume, projects, skills, experience, socialLinks };
}

