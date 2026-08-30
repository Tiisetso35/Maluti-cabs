import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import ServiceCard from '../components/ServiceCard.jsx'

const SERVICES = [
  {
    index: '01',
    title: 'Maseru Rides',
    description:
      'Convenient rides around Maseru for work, school, shopping, appointments, social events and everyday journeys.',
  },
  {
    index: '02',
    title: 'District Rides',
    description:
      'Travel between Maseru and districts across Lesotho, including Mafeteng, Leribe, Mokhotlong and other destinations.',
  },
  {
    index: '03',
    title: 'Group & Trip Transport',
    description:
      'Travelling with five or more people? Book a 7-seater, Quantum, Sprinter or bus for group trips, events and outings.',
  },
  {
    index: '04',
    title: '4×4 & Highland Trips',
    description:
      'Specialised transport for challenging mountain and highland routes such as Semonkong, Maletsunyane and remote destinations.',
  },
]

function Home() {
  return (
    <>
      <Header />

      <section className="hero">
        <div className="hero__inner">
          <p className="eyebrow">
            Maseru · Districts · Highlands · Lesotho
          </p>

          <h1>Your ride through the Mountain Kingdom.</h1>

          <p className="lead">
            Maloti Cabs connects passengers with local drivers for
            convenient and reliable journeys across Lesotho — from
            everyday Maseru rides to district travel, group trips and
            highland adventures.
          </p>

          <div className="hero__cta">
            <Link to="/book" className="btn btn-primary">
              Book a ride
            </Link>

            <Link to="/contact" className="hero__phone">
              Contact dispatch
            </Link>
          </div>
        </div>

        <svg
          className="road-divider"
          viewBox="0 0 1200 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 90 L0 55 C 150 20, 250 70, 400 45 C 550 20, 650 65, 800 40 C 950 15, 1050 55, 1200 30 L1200 90 Z"
            fill="#f5efe3"
          />

          <path
            d="M0 55 C 150 20, 250 70, 400 45 C 550 20, 650 65, 800 40 C 950 15, 1050 55, 1200 30"
            fill="none"
            stroke="#d9a441"
            strokeWidth="2"
            strokeDasharray="10 8"
          />
        </svg>
      </section>

      <section className="about">
        <div className="container about__grid">
          <div>
            <p className="eyebrow">About Maloti Cabs</p>

            <h2>
              Local transport, designed around Lesotho.
            </h2>

            <p>
              Maloti Cabs is built around a simple idea: make it
              easier for people in Lesotho to request reliable
              transport from local drivers.
            </p>

            <p>
              Whether you need a quick ride around Maseru, transport
              to another district, a vehicle for a group trip or a
              capable 4×4 for the highlands, Maloti Cabs is designed
              to connect you with the right transport.
            </p>
          </div>

          <div className="about__stats">
            <div className="stat">
              <strong>01</strong>
              <span>Maseru rides</span>
            </div>

            <div className="stat">
              <strong>02</strong>
              <span>District travel</span>
            </div>

            <div className="stat">
              <strong>03</strong>
              <span>Group transport</span>
            </div>

            <div className="stat">
              <strong>04</strong>
              <span>4×4 highland trips</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="container">
          <div className="services__header">
            <p className="eyebrow">Our services</p>

            <h2>
              One platform. Different ways to travel.
            </h2>

            <p>
              From a short trip across town to a group journey
              through the mountains, choose the service that fits
              your journey.
            </p>
          </div>

          <div className="services__grid">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.title}
                index={service.index}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home-booking-cta">
        <div className="container home-booking-cta__inner">
          <div>
            <p className="eyebrow">
              Ready when you are
            </p>

            <h2>
              Where do you want to go?
            </h2>

            <p>
              Share your pickup location, enter your destination
              and start your ride request.
            </p>
          </div>

          <Link
            to="/book"
            className="btn btn-primary"
          >
            Start booking
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home