'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  ArrowLeft,
  Shield,
  Eye,
  Lock,
  Users,
  Database,
  Globe,
} from 'lucide-react';

const Privacy = () => {
  const { data: session } = useSession();

  return (
    <div className='min-h-screen bg-prprimary p-4 lg:p-6'>
      <div className='max-w-4xl mx-auto space-y-6 lg:space-y-8'>
        {/* Header */}
        <div className='flex items-center space-x-4'>
          <Link href='/profile'>
            <Button
              size='icon'
              className='text-white hover:bg-white/20 w-10 h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className='text-white text-2xl lg:text-3xl font-bold'>
              Privacy Policy
            </h1>
            <p className='text-white/60 text-sm lg:text-base'>
              How we protect and handle your data
            </p>
          </div>
        </div>

        {/* Privacy Content */}
        <div className='space-y-6'>
          {/* Introduction */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Shield size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Privacy Policy
              </h2>
            </div>
            <p className='text-white/80 text-sm lg:text-base leading-relaxed mb-4'>
              This Privacy Policy describes how Pixery Bilgi Teknolojileri A.S
              (Pixery, &quot;we&quot; or &quot;us&quot;) protects your privacy
              when you use Fling application software, website (collectively our
              &quot;App&quot;or &quot;Fling app&quot;).
            </p>
            <div className='p-4 bg-red-500/10 border border-red-500/20 rounded-lg'>
              <p className='text-red-400 text-sm font-medium mb-2'>
                IMPORTANT NOTICE
              </p>
              <p className='text-white/80 text-sm'>
                PLEASE READ THIS PRIVACY POLICY CAREFULLY. BY ACCESSING OR USING
                THE SERVICE, YOU AGREE TO BE BOUND BY THE TERMS AND CONDITIONS
                DESCRIBED HEREIN AND ALL TERMS AND CONDITIONS INCORPORATED BY
                REFERENCE. IF YOU DO NOT AGREE TO ALL OF THE TERMS AND
                CONDITIONS SET FORTH BELOW, YOU MAY NOT USE THE FLING APP.
              </p>
            </div>
            <p className='text-white/80 text-sm lg:text-base mt-4'>
              If you live in the European Union, you confirm to have reached the
              legally required minimum age in your country for the processing of
              your personal data and that you have the approval of someone with
              parental authority.
            </p>
          </div>

          {/* Data Controller */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Database size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Who is responsible for the processing of your personal data
              </h2>
            </div>
            <p className='text-white/80 text-sm lg:text-base leading-relaxed'>
              Pixery Bilgi Teknolojileri A.S acts as data controller for the
              collection and processing of your personal data. In case of in app
              purchases Pixery acts together with the payment service provider,
              each for its own responsibilities. For example: the payment
              service provider, and not Pixery, is responsible for the
              processing of your data for the financial transaction and for
              invoicing your in-app purchases to you.
            </p>
          </div>

          {/* Information We Collect */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Database size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                The What & How of Information We Collect
              </h2>
            </div>

            <div className='space-y-4'>
              <div className='p-4 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium mb-2'>
                  Personal Information
                </h3>
                <p className='text-white/70 text-sm mb-2'>
                  We collect certain personal information that you voluntarily
                  provide to us. For example, we collect your name, email
                  address, user name, social network information and other
                  information you provide us when you register, set up an
                  account, contact us by e-mail or use our services. We may also
                  obtain information from other companies and combine that with
                  information we collect on the Fling App; for example, when you
                  link your account with Facebook, we might have access to your
                  name.
                </p>
              </div>

              <div className='p-4 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium mb-2'>User Content</h3>
                <p className='text-white/70 text-sm mb-2'>
                  We collect your personal information contained in any User
                  Content you create, share, store or submit to the App, which
                  may include photo, video or other image files, music works,
                  sound recording, narration, written forum comments,
                  information, data, text, scripts, graphics and interactive
                  features generated, provided or otherwise made accessible by
                  Fling App.
                </p>
              </div>

              <div className='p-4 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium mb-2'>
                  Information about others
                </h3>
                <p className='text-white/70 text-sm mb-2'>
                  With your permission, Fling may access your contact list
                  available on your mobile device or in other social networks in
                  order to share your User Content, or to invite your friends
                  and contacts to connect with our Service. We may also collect
                  information about others if you use our Service to upload,
                  share and/or distribute User Content that contains information
                  about others, including their name, image and online contact
                  information.
                </p>
              </div>

              <div className='p-4 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium mb-2'>
                  Content and Metadata
                </h3>
                <p className='text-white/70 text-sm mb-2'>
                  User Content may be accompanied by additional Content such as
                  a hashtag (e.g., to mark keywords), comments, or may include
                  metadata like a geotag. This makes your User Content more
                  searchable by others and more interactive. If you geotag your
                  photo or tag your photo using others&apos; APIs then your
                  latitude and longitude will be stored with the photo and may
                  be searchable (e.g., through a location or map feature) if
                  your photo is made public by you in accordance with your
                  privacy settings.
                </p>
              </div>

              <div className='p-4 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium mb-2'>
                  Use of other technology to collect information
                </h3>
                <p className='text-white/70 text-sm mb-2'>
                  When you access the Fling App by or through a mobile device,
                  we may receive or collect and store a unique identification
                  numbers associated with your device (&quot;Device ID&quot;),
                  mobile carrier, device type and manufacturer, phone number,
                  and, depending on your mobile device settings, your
                  geographical location data, including GPS coordinates (e.g.
                  latitude and/or longitude) or similar information regarding
                  the location of your mobile device.
                </p>
              </div>
            </div>
          </div>

          {/* How We Use Information */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Eye size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Purposes of data processing, How We Use Your Personal
                Information
              </h2>
            </div>

            <p className='text-white/80 text-sm lg:text-base mb-4'>
              We use personal information collected through the Fling App:
            </p>

            <div className='space-y-3'>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to communicate with you or third parties, including payment
                  service providers;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to process your requests and transactions;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to improve the Fling App and to share with you any updates,
                  upgrades and notices concerning the Fling App;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to customize the services and/or products we provide to you;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to assist with our product and service development;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to make statistical and other analysis about the use of our
                  services;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to attempt to detect abnormal use or fraud;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to take the appropriate technical and organisational
                  security measures in order to protect your personal data;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • to comply with legitimate requests or orders from competent
                  public authorities and courts, including data protection
                  authorities;
                </p>
              </div>
            </div>

            <div className='mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg'>
              <h3 className='text-blue-400 font-medium mb-2'>
                For Users in the European Union: legal grounds for processing of
                your personal data
              </h3>
              <ul className='text-white/70 text-sm space-y-1'>
                <li>
                  • For the purposes described above under point a,b,c,d Pixery
                  invokes the necessity of the data processing for the execution
                  of the contract with you.
                </li>
                <li>
                  • For the purposes described above under point e,f,g Pixery
                  invokes its legitimate interest.
                </li>
                <li>
                  • For the purposes described above under point h and i Pixery
                  invokes its legal obligations (including art. 32 GDPR,
                  security of processing personal data).
                </li>
              </ul>
            </div>
          </div>

          {/* Data Sharing */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Users size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Sharing Your Personal Information
              </h2>
            </div>

            <p className='text-white/80 text-sm lg:text-base mb-4'>
              Personal information (and non-personal information) collected
              through the Fling App may be shared with companies and
              organizations that perform services on our behalf (for example,
              companies that provide data management or other support services
              to us such as data storage and Web hosting services). We may share
              your personal information (and non-personal information) with
              third parties to serve you relevant advertising and market our
              products.
            </p>

            <p className='text-white/80 text-sm lg:text-base mb-4'>
              We may also share your personal information with:
            </p>

            <div className='space-y-3'>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium text-sm'>
                  Related Companies
                </h3>
                <p className='text-white/60 text-xs'>
                  Other companies owned by or under common ownership as Fling,
                  which also includes our subsidiaries (i.e., any organization
                  we own or control) or our ultimate holding company (i.e., any
                  organization that owns or controls us) and any subsidiaries it
                  owns. These companies will use your personal information in
                  the same way as we can under this Policy;
                </p>
              </div>

              <div className='p-3 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium text-sm'>
                  Service Providers
                </h3>
                <p className='text-white/60 text-xs'>
                  Third party vendors, consultants and other service providers
                  that perform services on our behalf, in order to carry out
                  their work for us, which may include identifying and serving
                  targeted advertisements, content or service fulfillment, or
                  providing analytics services;
                </p>
              </div>

              <div className='p-3 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium text-sm'>
                  Business Partners
                </h3>
                <p className='text-white/60 text-xs'>
                  Our business partners who offer a service to you jointly with
                  us, for example, when running a co-sponsored contest or
                  promotion;
                </p>
              </div>

              <div className='p-3 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium text-sm'>
                  Legal Requirements
                </h3>
                <p className='text-white/60 text-xs'>
                  Other parties in connection with any company transaction, such
                  as a merger, sale of company assets or shares, reorganization,
                  financing, change of control or acquisition of all or a
                  portion of our business by another company or third party or
                  in the event of bankruptcy or related or similar proceedings;
                  and Third parties as required to (i) satisfy any applicable
                  law, regulation, subpoena/court order, legal process or other
                  government request, (ii) enforce our Terms of Use Agreement,
                  including the investigation of potential violations thereof,
                  (iii) investigate and defend ourselves against any third party
                  claims or allegations, (iv) protect against harm to the
                  rights, property or safety of Fling, its users or the public
                  as required or permitted by law and (v) detect, prevent or
                  otherwise address criminal (including fraud or stalking),
                  security or technical issues.
                </p>
              </div>
            </div>

            <p className='text-white/80 text-sm lg:text-base mt-4'>
              We may also share information with others in an aggregated and
              anonymous form that does not reasonably identify you directly as
              an individual.
            </p>
          </div>

          {/* Digital Advertising */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Digital Advertising
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              We may partner with ad networks and other ad serving providers
              (Advertising Providers) that serve ads on behalf of us and others
              on non-affiliated platforms. Subject to your settings, we provide
              certain Information to Advertising Providers who will use them to
              serve you with ads. This information may contain the following,
              without limitation: age, gender, device unique identity or other
              device identifiers and settings, information about your use of the
              Services or other Internet sites, information about
              advertisements. To exercise these rights, please use the relevant
              tools within the Fling application settings. For security reasons,
              we will only be able to respond to your request if you confirm
              your request with your email address. If you want us to correct
              data, we ask you to clearly specify which personal data are
              inaccurate and to provide us with proof of why they are
              inaccurate.
            </p>
            <p className='text-white/80 text-sm lg:text-base'>
              Pixery sends your data to the USA if and to the extent necessary
              for the provision of our services. The security of your personal
              data is regulated under the EU-US Privacy Shield
              (https://www.privacyshield.gov) for the recipients certified
              thereunder.
            </p>
          </div>

          {/* Data Retention */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              For Users in the European Union: data retention period. How long
              do we process your personal data?
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              Your personal data are processed for as long as necessary for the
              processing purposes mentioned above. Pixery will de-identify your
              personal data when these are no longer necessary for the said
              purposes, unless:
            </p>
            <ul className='text-white/70 text-sm space-y-2'>
              <li>
                • a legitimate intrest of Pixery or a third party to archive
                your personal data in an identifiable form prevails over your
                intrest to de-identify;
              </li>
              <li>
                • a legal measure, mandatory public authority measure or court
                order prevents such de-identification.
              </li>
            </ul>
          </div>

          {/* Your Rights */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Globe size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                For California Residents and Users in the European Union: what
                rights do you have related to the processing of your personal
                data?
              </h2>
            </div>

            <p className='text-white/80 text-sm lg:text-base mb-4'>
              You have the right to:
            </p>

            <div className='space-y-3'>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • request access to all personal data we process about you;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • request that we correct any personal data we process about
                  you that are inaccurate, incomplete or outdated.
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • object to the processing of your personal data if you have
                  serious and legitimate reasons relating to your specific
                  circumstances that justify such an objection.
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • request that we delete all personal data we process about
                  you if those data are no longer necessary for the purposes for
                  which they were collected.
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • withdraw your prior consent for your personal data to be
                  processed. In this respect, you need to be aware of the fact
                  that this request will be assessed and weighed against: our
                  overriding interests; any legal or judicial decisions that
                  oppose the erasure
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • request that the processing of your personal data be
                  restricted. This is possible when: you dispute the accuracy of
                  the personal data; processing is unlawful; the personal data
                  are no longer necessary for the purposes outlined above, but
                  when you need the data for your defence in the context of
                  legal proceedings;
                </p>
              </div>
              <div className='p-3 bg-prshade/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • obtain your personal data from us in a structured, commonly
                  used and machine-readable form. If you so wish, you have the
                  right to provide your personal data to another service
                  provider (= right to transferability of data).
                </p>
              </div>
            </div>

            <p className='text-white/80 text-sm lg:text-base mt-4'>
              To exercise these rights, please send an email to
              support@pixerylabs.com. Some of those rights can also be exercised
              by using the relevant tools within the Fling application settings.
              For security reasons, we will only be able to respond to your
              request if you confirm your request with your email address. If
              you want us to correct data, we ask you to clearly specify which
              personal data are inaccurate and to provide us with proof of why
              they are inaccurate.
            </p>

            <p className='text-white/80 text-sm lg:text-base mt-4'>
              Your right to object to the processing of your personal data for
              direct marketing purposes is free of charge and can be exercised
              without having to state grounds by clicking the unsubscribe link
              in any promotional or commercial e-mail we send you.
            </p>

            <p className='text-white/80 text-sm lg:text-base mt-4'>
              We will try to respond to any request in a timely manner. Please
              note that we are within our rights to decline your request if this
              is clearly intended to cause Pixery or our affiliated
              organisations harm or prejudice, e.g. by sending frequent
              (unfounded) requests in a short period of time. We also reserve
              the right to review your request for erasure against statutory or
              regulatory obligations that conflict with such erasure.
            </p>
          </div>

          {/* Links to Third Party Websites */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Links to Third Party Websites
            </h2>
            <p className='text-white/80 text-sm lg:text-base'>
              Fling App may contain links to and from third party websites of
              our business partners, advertisers, and social media sites. If you
              follow a link to any of these websites, please note that these
              websites have their own privacy policies and that we do not accept
              any responsibility or liability for their policies. Please check
              the individual policies before you submit any information to those
              websites.
            </p>
          </div>

          {/* California Residents */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              CALIFORNIA RESIDENTS
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              If you are a California resident, California Civil Code Section
              1798.83 permits you to request information regarding the
              disclosure of your personal information (if any) by Fling to third
              parties for the third parties direct marketing purposes. To make
              this request, please email support@pixerylabs.com.
            </p>
            <p className='text-white/80 text-sm lg:text-base'>
              If you are a California resident under the age of 18, and a
              registered user of any site where this policy is posted,
              California Business and Professions Code Section 22581 permits you
              to request and obtain removal of content or information you have
              publicly posted. To exercise these rights, please use the relevant
              tools within the Fling application settings. For security reasons,
              we will only be able to respond to your request if you confirm
              your request with your email address. If you want us to correct
              data, we ask you to clearly specify which personal data are
              inaccurate and to provide us with proof of why they are
              inaccurate.
            </p>
          </div>

          {/* Changes to Privacy Policy */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Changes to this Privacy Policy
            </h2>
            <p className='text-white/80 text-sm lg:text-base'>
              We may change this Privacy Policy from time to time. If we make
              any changes to this Privacy Policy that we think materially alter
              your rights, then we will post the latest policy to this site and
              change the Last Updated date below. We encourage you to review
              this Privacy Policy whenever you visit the Fling App to understand
              how your personal information is used.
            </p>
          </div>

          {/* Contact Information */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Contact Us
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
            </p>

            <div className='space-y-2 text-white/70 text-sm'>
              <p>
                <strong>Email:</strong> support@pixerylabs.com
              </p>
            </div>

            <div className='mt-6 p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg'>
              <p className='text-white/80 text-sm'>
                <strong>Last Updated:</strong> April 16, 2024
              </p>
              <p className='text-white/60 text-xs mt-1'>
                This policy may be updated periodically. We will notify you of
                any material changes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
