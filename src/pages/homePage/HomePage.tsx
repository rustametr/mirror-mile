import type { Config, Project, Reviews } from '../../types';
import { Hero } from '../../components/organisms/hero/Hero';
import { HowItWorks } from '../../components/organisms/howItWorks/HowItWorks';
import { Services } from '../../components/organisms/services/Services';
import { Packages } from '../../components/organisms/packages/Packages';
import { Process } from '../../components/organisms/process/Process';
import { Gallery } from '../../components/organisms/gallery/Gallery';
import { ReviewsSection } from '../../components/organisms/reviewsSection/ReviewsSection';
import { Contact } from '../../components/organisms/contact/Contact';
import './HomePage.css';

type HomePageProps = {
	config: Config;
	projects: Project[];
	reviews: Reviews | null;
	galleryError: boolean;
	reviewError: boolean;
};

export const HomePage = ({
	config,
	projects,
	reviews,
	galleryError,
	reviewError,
}: HomePageProps) => {
	return (
		<main>
			<Hero config={config} />
			<HowItWorks />
			<Services config={config} />
			<Packages />
			<Process />
			{projects.length > 0 && (
				<Gallery
					config={config}
					projects={projects}
					galleryError={galleryError}
				/>
			)}
			<ReviewsSection
				config={config}
				reviews={reviews}
				reviewError={reviewError}
			/>
			<Contact config={config} />
		</main>
	);
};
