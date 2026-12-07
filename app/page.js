import PortfolioHome from './component/PortfolioHome';
import { getPortfolioContent, getResumeDownloadUrl } from './lib/portfolio-content';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const content = await getPortfolioContent();
  return <PortfolioHome content={content} resumeDownloadUrl={getResumeDownloadUrl()} />;
}
