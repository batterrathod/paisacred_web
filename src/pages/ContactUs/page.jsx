import React from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Breadcrumb from '../../components/layout/Breadcrumb';
import ContactHero from '../../components/contact-us/ContactHero';
import ContactForm from '../../components/contact-us/ContactForm';
import ContactInfo from '../../components/contact-us/ContactInfo';
import JoinTeamSection from '../../components/contact-us/JoinTeamSection';
import ServiceCities from '../../components/contact-us/ServiceCities';

const ContactUs = () => {
    const fontStyle = `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
        * {
            font-family: 'Montserrat', sans-serif;
        }
    `;

    return (
        <>
            <style>{fontStyle}</style>
            <Header />
            <main className="min-h-screen bg-white">
                <Breadcrumb items={[{ label: 'Contact Us' }]} />
                <ContactHero />
                <div className="max-w-300 mx-auto px-4 sm:px-6 md:px-8 lg:px-[80px]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[96px] items-center justify-center">
                        <ContactInfo />
                        <ContactForm />
                    </div>
                </div>
                <JoinTeamSection />
                <ServiceCities />
            </main>
            <Footer />
        </>
    );
};

export default ContactUs;