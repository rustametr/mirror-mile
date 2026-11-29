import type { Config, Project, Reviews } from '../types';
import { Hero } from '../components/organisms/Hero';
import { HowItWorks } from '../components/organisms/HowItWorks';
import { Services } from '../components/organisms/Services';
import { Packages } from '../components/organisms/Packages';
import { Process } from '../components/organisms/Process';
import { Gallery } from '../components/organisms/Gallery';
import { ReviewsSection } from '../components/organisms/ReviewsSection';
import { Contact } from '../components/organisms/Contact';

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
