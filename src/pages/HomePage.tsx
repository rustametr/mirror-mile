import type { Config, Project, Reviews } from '../types';
import { Hero } from '../components/organisms/Hero';
import { Services } from '../components/organisms/Services';
import { Gallery } from '../components/organisms/Gallery';
import { ReviewsSection } from '../components/organisms/ReviewsSection';
import { Contact } from '../components/organisms/Contact';
export function HomePage({ config, projects, reviews, galleryError, reviewError }: { config: Config; projects: Project[]; reviews: Reviews | null; galleryError: boolean; reviewError: boolean }) {
  return <main id="home"><Hero config={config}/><div className="strip"><span>01 / WE COME TO YOU</span><span>02 / ATTENTION TO DETAIL</span><span>03 / PREMIUM CARE</span></div><Services config={config}/><Gallery config={config} projects={projects} galleryError={galleryError}/><ReviewsSection config={config} reviews={reviews} reviewError={reviewError}/><Contact config={config}/></main>;
}
