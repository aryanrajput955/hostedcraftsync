import type {Metadata} from 'next'
import './globals.css'
import Navbar from './Components/Header'
import Footer from './Components/Footer'
import SmoothScroll from './Components/SmoothScroll';
import RouteChangeHandler from './Components/RouteChangeHandler';




export const metadata: Metadata = {
	title: 'TheCraftSync',
	description: 'Digital Agency for all your crafting needs.Make your ideas come to life with our expert crafting services.',
	icons: {
		icon: '/black-logo.png',
		shortcut: '/black-logo.png',
		apple: '/black-logo.png',
	},
	openGraph: {
		title: 'TheCraftSync',
		description: 'Digital Agency for all your crafting needs.Make your ideas come to life with our expert crafting services.',
		url: 'https://thecraftsync.com',
		siteName: 'TheCraftSync',
		images: [
			{
				url: '/logo.png',
				width: 1200,
				height: 630,
				alt: 'TheCraftSync Logo',
			},
		],
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'TheCraftSync',
		description: 'Digital Agency for all your crafting needs.Make your ideas come to life with our expert crafting services.',
		images: ['/logo.png'],
	},
	themeColor: '#000000',
	formatDetection: {
		telephone: false,
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='en'>
			<body className='antialiased'>
				<RouteChangeHandler />
				<Navbar />
				<SmoothScroll>{children}</SmoothScroll>
				<Footer />
			</body>
		</html>
	)
}

