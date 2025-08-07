'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  ArrowLeft,
  FileText,
  Shield,
  Users,
  AlertTriangle,
  CheckCircle,
  Lock,
  Globe,
  Copyright,
} from 'lucide-react';

const Terms = () => {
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
              Terms of Service
            </h1>
            <p className='text-white/60 text-sm lg:text-base'>
              Please read these terms carefully before using our service
            </p>
          </div>
        </div>

        {/* Terms Content */}
        <div className='space-y-6'>
          {/* Introduction */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <FileText size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Agreement to Terms
              </h2>
            </div>
            <p className='text-white/80 text-sm lg:text-base leading-relaxed mb-4'>
              Please read these Terms of Service and our Privacy Policy
              (collectively, the &quot;Agreement&quot;) carefully before using
              the Fling application software, website (collectively our
              &quot;App&quot;) provided by Pixery Bilgi Teknolojileri A.S.
              (Pixery, &quot;we,&quot; or &quot;us&quot;). By using our App, you
              agree to become bound by all the terms and conditions of this
              Agreement. If you do not agree to all the terms and conditions of
              this Agreement, you shouldn&apos;t and aren&apos;t permitted to
              use the App. Pixery reserves the right to make unilateral
              modifications to the terms of the Agreement. This Agreement
              applies to all visitors, users, and others who download, access or
              use the App (&quot;Users&quot;).
            </p>
          </div>

          {/* Fling App License */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>Fling App</h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              Subject to the terms and conditions of this Agreement, you are
              hereby granted a non-exclusive, limited, non-transferable, freely
              revocable license to use the App for your personal, private, non
              commercial use, and only in accordance with the features of the
              App as it is marketed by Pixery. Pixery reserves all rights not
              expressly granted herein in the App and the Pixery IP (as defined
              below). Pixery may terminate or suspend this license at any time
              for any reason or no reason.
            </p>
          </div>

          {/* Commercial Use */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Commercial Use
            </h2>
            <p className='text-white/80 text-sm lg:text-base'>
              You may not use the App for commercial purposes. It is forbidden
              for any third parties to use any content from the App for
              commercial purposes as well.
            </p>
          </div>

          {/* Fling Accounts */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Users size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Fling Accounts
              </h2>
            </div>

            <div className='space-y-4'>
              <p className='text-white/80 text-sm lg:text-base'>
                Your Fling account gives you access to the App and functionality
                that we may establish and maintain from time to time and in our
                sole discretion. By connecting to Fling with a third-party
                service, you give us permission to access and use your
                information from that service as permitted by that service, and
                to store your log-in credentials for that service.
              </p>

              <div className='p-4 bg-prshade/20 rounded-lg'>
                <h3 className='text-white font-medium mb-2'>
                  Account Responsibilities
                </h3>
                <ul className='text-white/70 text-sm space-y-1'>
                  <li>
                    • You may never use another User&apos;s account without
                    permission, allow others to use your account or transfer
                    your account to others
                  </li>
                  <li>
                    • When creating your account, you must provide accurate and
                    complete information
                  </li>
                  <li>
                    • You are solely responsible for the activity that occurs on
                    your account, and you must keep your account password secure
                  </li>
                  <li>
                    • We encourage you to use &quot;strong&quot; passwords
                    (passwords that use a combination of upper and lower case
                    letters, numbers and symbols) with your account
                  </li>
                  <li>
                    • You must notify Pixery immediately of any breach of
                    security or unauthorized use of your account
                  </li>
                  <li>
                    • Pixery will not be liable for any losses caused by any
                    unauthorized use of your account
                  </li>
                </ul>
              </div>

              <p className='text-white/80 text-sm lg:text-base'>
                By providing Pixery your email address you consent to our using
                the email address to send you App-related notices, including any
                notices required by law, in lieu of communication by postal
                mail.
              </p>
            </div>
          </div>

          {/* Usage Rules */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <CheckCircle size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>Usage Rules</h2>
            </div>

            <p className='text-white/80 text-sm lg:text-base mb-4'>
              You agree not to engage in any of the following prohibited
              activities:
            </p>

            <div className='space-y-3'>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (i) copying, distributing, or disclosing any part of the App
                  in any medium, including without limitation by any automated
                  or non-automated &quot;scraping&quot;;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (ii) using any automated system, including without limitation
                  &quot;robots,&quot; &quot;spiders,&quot; &quot;offline
                  readers,&quot; etc., to access the App in a manner that sends
                  more request messages to the servers used by App than a human
                  can reasonably produce in the same period of time by using a
                  conventional on-line web browser;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (iii) transmitting spam, chain letters, or other unsolicited
                  email;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (iv) attempting to interfere with, compromise the system
                  integrity or security or decipher any transmissions to or from
                  the servers running the App;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (v) taking any action that imposes, or may impose at our sole
                  discretion an unreasonable or disproportionately large load on
                  our infrastructure;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (vi) uploading invalid data, viruses, worms, or other software
                  agents through the App;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (vii) collecting or harvesting any personally identifiable
                  information, including account names, from the App;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (viii) using the App for any commercial purposes;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (ix) impersonating another person or otherwise misrepresenting
                  your affiliation with a person or entity, conducting fraud,
                  hiding or attempting to hide your identity;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (x) interfering with the proper working of the App;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (xi) accessing any content on the App through any technology
                  or means other than those capabilities provided by the App;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  (xii) bypassing the measures we may use to prevent or restrict
                  access to the App, including without limitation features that
                  prevent or restrict use or copying of any content or enforce
                  limitations on use of the App or the content therein.
                </p>
              </div>
            </div>

            <p className='text-white/80 text-sm lg:text-base mt-4'>
              We may, without prior notice, change the App, stop providing the
              App or features of the App, to you or to Users generally, or
              create usage limits for the App. We may permanently or temporarily
              terminate or suspend your access to the App, or delete any User
              Content (as defined below), without notice and liability for any
              reason, including if in our sole determination you violate any
              provision of this Agreement, or for no reason. Upon termination
              for any reason or no reason, you continue to be bound by this
              Agreement.
            </p>
          </div>

          {/* Community Guidelines */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Community Guidelines
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              The purpose of Fling is to build a community of Fling fans to
              engage in positive and productive conversation. A team at Pixery
              monitors the app and all community hubs daily to make sure
              postings and discussions are appropriate in nature.
            </p>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              By posting/using the mobile application - Fling - you agree that
              we may use your likeness or comments to promote the Fling brand.
              We reserve the right to remove content and/or block you from the
              community page if your posts are deemed inappropriate due to the
              following:
            </p>

            <div className='space-y-3'>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • Contain language, images or video that is determined to be
                  profane, obscene, vulgar or lewd;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • Use language that can be perceived as derogatory or
                  discriminatory (including comments about sex, age, race,
                  sexual orientation, political or religious affiliation);
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • Spamming comments posted regarding the same content matter,
                  links, video, or any other media;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • Use of specific names of individuals, clubs or identifiable
                  names with language that defames, abuses, or threatens;
                </p>
              </div>
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                <p className='text-white/70 text-sm'>
                  • Promotion of any advertisement for products or services
                  (unless approved by Pixery)
                </p>
              </div>
            </div>
          </div>

          {/* Third-Party Content */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Third-Party Content
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              In order to provide you with the best experience using our
              technology, we may use the third-party videos or sounds and offer
              you a library of such content for the templates.
            </p>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              We use such content only in compliance with their respective Terms
              of Use, in good faith and conforming to the Fair Use/Fair Dealing
              Doctrine under the applicable laws. In particular, the purpose of
              the content&apos; use is transformative. The original materials
              are used in a new unanticipated way, namely the results of the
              materials&apos; use create the completely new videos, which are
              inherently of parodic nature. The results of the materials&apos;
              use differ significantly from the original by the character,
              mostly parodic or satiric, and alter the originals with the new
              meaning, expression and message, creating the object of ridicule.
              The extent of use is strictly limited by the purpose of
              transformation.
            </p>
            <p className='text-white/80 text-sm lg:text-base'>
              We do not claim any rights whatsoever to the original pictures,
              sounds, videos or other intellectual property displayed on the
              materials contained in the templates and/or used by us in
              accordance with the Fair Use/Fair Dealing Doctrine, as prescribed
              herein or under the applicable laws. The contents of the templates
              are used solely for the purposes of creation of a transformative
              works (including parodies) on the terms set out herein. You shall
              not use such content otherwise than as allowed by the Fair
              Use/Fair Dealing Doctrine.
            </p>
          </div>

          {/* User Content */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              User Content
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              Some areas of the App provide Users the capability to create,
              share and post content such as profile information, photographs,
              videos, images, musical works, sound recording, narration, text
              and other material used to create a video clip, audio clip,
              picture, questions, and other material or information (any such
              materials a User provides, shares, submits, displays, or otherwise
              creates using the App are &quot;User Content&quot;). We claim no
              ownership rights over User Content created by you. Pixery has the
              right (but not the obligation) in its sole discretion to remove
              any User Content that is stored via the App.
            </p>

            <div className='p-4 bg-red-500/10 border border-red-500/20 rounded-lg mb-4'>
              <h3 className='text-red-400 font-medium mb-2'>
                Prohibited User Content
              </h3>
              <p className='text-white/70 text-sm mb-2'>
                You agree not to post, store, transmit, create or share any User
                Content that:
              </p>
              <ul className='text-white/70 text-sm space-y-1'>
                <li>
                  • (i) may create a risk of harm, loss, physical or mental
                  injury, emotional distress, death, disability, disfigurement,
                  or physical or mental illness to you, to any other person, or
                  to any animal;
                </li>
                <li>
                  • (ii) may create a risk of any other loss or damage to any
                  person or property;
                </li>
                <li>
                  • (iii) seeks to harm or exploit children by exposing them to
                  inappropriate content, asking for personally identifiable
                  details or otherwise;
                </li>
                <li>• (iv) may constitute or contribute to a crime or tort;</li>
                <li>
                  • (v) contains any information or content that we deem to be
                  unlawful, harmful, abusive, racially or ethnically offensive,
                  defamatory, infringing, invasive of personal privacy or
                  publicity rights, harassing, humiliating to other people
                  (publicly or otherwise), libelous, threatening, profane, or
                  otherwise objectionable;
                </li>
                <li>
                  • (vi) contains any information or content that is illegal
                  (including, without limitation, the disclosure of insider
                  information under securities law or of another party&apos;s
                  trade secrets);
                </li>
                <li>
                  • (vii) contains any information or content that you do not
                  have a right to make available under any law or under
                  contractual or fiduciary relationships.
                </li>
              </ul>
            </div>

            <p className='text-white/80 text-sm lg:text-base'>
              You agree that any User Content that you create, store, or share
              does not and will not violate third-party rights of any kind,
              including without limitation any Intellectual Property Rights (as
              defined below) or rights of privacy. Pixery reserves the right,
              but is not obligated, to reject and/or remove any User Content
              (that Pixery believes, in its sole discretion, violates these
              provisions, wholly or partially.
            </p>
          </div>

          {/* User Content License Grant */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              User Content License Grant
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              If you share your User Content with Fling or link your User
              Content to Fling on a third party service (including, for example,
              by using the tag #Fling on Instagram or tagging #Fling on
              Facebook), you expressly grant, and you represent and warrant that
              you have all rights necessary to grant, to Pixery a royalty-free,
              sublicensable, transferable, perpetual, irrevocable,
              non-exclusive, worldwide license to maintain in its servers, use,
              reproduce, modify, publish, list information regarding, edit,
              translate, distribute, syndicate, publicly perform, publicly
              display, and make derivative works of and/or sub-license, for
              purposes that Pixery deems fit all such User Content, including
              without limitation distributing your content through multiple paid
              tiers of the Fling application and your name, voice, and/or
              likeness as contained in your User Content, in whole or in part,
              and in any form, media or technology, whether now known or
              hereafter developed, for use in connection with the App and
              Pixery&apos;s (and its successors&apos; and affiliates&apos;)
              business, including without limitation for promoting and
              redistributing part or all of our App (and derivative works
              thereof) in any media formats and through any media channels.
            </p>
            <p className='text-white/80 text-sm lg:text-base'>
              You hereby understand and declare that the aforementioned license
              grant includes Pixery&apos;s right to list your User Content
              and/or any part thereof in such sections as &quot;favorites&quot;,
              main screen and other screens in the App and related advertising
              materials. Furthermore, such grant includes the right to allow
              other Users to use any part or element (e.g. music) of your User
              Content, and to publish their own content, which may include a
              part or element from your User Content in the App or any other
              media they deem fit.
            </p>
          </div>

          {/* Indemnity */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>Indemnity</h2>
            <p className='text-white/80 text-sm lg:text-base'>
              You agree to defend, indemnify and hold harmless Pixery and its
              subsidiaries, agents, licensors, managers, and other affiliated
              companies, and their employees, contractors, agents, officers and
              directors, from and against any and all claims, damages,
              obligations, losses, liabilities, costs or debt, and expenses
              (including but not limited to attorney&apos;s fees) arising from:
              (i) your use of and access to the App, including any data or
              content transmitted or received by you; (ii) your violation of any
              term of this Agreement, including without limitation your breach
              of any of the representations and warranties above; (iii) your
              violation of any third-party right, including without limitation
              any right of privacy or Intellectual Property Rights; (iv) your
              violation of any applicable law, rule or regulation; (v) any claim
              or damages that arise as a result of any of your User Content,
              including without limitation any User Content, or any that is
              created, stored, shared or submitted via your account; or (vi) any
              other party&apos;s access and use of the App with your unique
              username, password or other appropriate security code.
            </p>
          </div>

          {/* No Warranty */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <AlertTriangle size={24} className='text-yellow-400' />
              <h2 className='text-white text-xl font-semibold'>No Warranty</h2>
            </div>
            <div className='p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg'>
              <p className='text-white/80 text-sm lg:text-base'>
                THE APP IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS
                AVAILABLE&quot; BASIS. USE OF THE APP IS AT YOUR OWN RISK. TO
                THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE APP IS
                PROVIDED WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR
                IMPLIED, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF
                MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR
                NON-INFRINGEMENT. NO ADVICE OR INFORMATION, WHETHER ORAL OR
                WRITTEN, OBTAINED BY YOU FROM PIXERY OR THROUGH THE APP WILL
                CREATE ANY WARRANTY NOT EXPRESSLY STATED HEREIN.
              </p>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Shield size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Limitation of Liability
              </h2>
            </div>
            <div className='p-4 bg-red-500/10 border border-red-500/20 rounded-lg'>
              <p className='text-white/80 text-sm lg:text-base'>
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT
                SHALL PIXERY, ITS AFFILIATES, AGENTS, DIRECTORS, EMPLOYEES,
                SUPPLIERS OR LICENSORS BE LIABLE FOR ANY INDIRECT, PUNITIVE,
                INCIDENTAL, SPECIAL, CONSEQUENTIAL OR EXEMPLARY DAMAGES,
                INCLUDING WITHOUT LIMITATION DAMAGES FOR LOSS OF PROFITS,
                GOODWILL, USE, DATA OR OTHER INTANGIBLE LOSSES, THAT RESULT FROM
                THE USE OF, OR INABILITY TO USE, THIS APP. UNDER NO
                CIRCUMSTANCES WILL FLING BE RESPONSIBLE FOR ANY DAMAGE, LOSS OR
                INJURY RESULTING FROM HACKING, TAMPERING OR OTHER UNAUTHORIZED
                ACCESS OR USE OF THE APP OR YOUR ACCOUNT OR THE INFORMATION
                CONTAINED THEREIN.
              </p>
            </div>
          </div>

          {/* No Third-Party Beneficiaries */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              No Third-Party Beneficiaries
            </h2>
            <p className='text-white/80 text-sm lg:text-base'>
              You agree that, except as otherwise expressly provided in this
              Agreement, there shall be no third-party beneficiaries to this
              agreement.
            </p>
          </div>

          {/* Trademark Information */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Trademark Information
            </h2>
            <p className='text-white/80 text-sm lg:text-base'>
              You agree that all of Fling trademarks, trade names, service marks
              and other Fling logos and brand features, and product and service
              names are trademarks and the property of Pixery (the &quot;Fling
              Marks&quot;). Without prior permission, you agree not to display
              or use in any manner the Fling Marks.
            </p>
          </div>

          {/* Copyright Infringement */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <div className='flex items-center space-x-3 mb-4'>
              <Copyright size={24} className='text-purple-400' />
              <h2 className='text-white text-xl font-semibold'>
                Procedure for Making Claims of Copyright Infringement
              </h2>
            </div>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              We respect intellectual property rights, including copyrights. The
              use of any material or content (including video or sound) is
              prohibited if you do not own the related intellectual property
              rights, or own the necessary licenses. We reserve to take down any
              content that violates intellectual property rights.
            </p>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              If you believe that your work has been copied and posted on the
              App in a way that constitutes copyright infringement, please
              provide our Copyright Agent with the following information:
            </p>
            <div className='space-y-2 text-white/70 text-sm'>
              <p>
                • (1) an electronic or physical signature of the person
                authorized to act on behalf of the owner of the copyright
                interest;
              </p>
              <p>
                • (2) a description of the copyrighted work that you claim has
                been infringed;
              </p>
              <p>
                • (3) a description of the location on the App of the material
                that you claim is infringing;
              </p>
              <p>• (4) your address, telephone number and e-mail address;</p>
              <p>
                • (5) a written statement by you that you have a good faith
                belief that the disputed use is not authorized by the copyright
                owner, its agent or the law;
              </p>
              <p>
                • (6) a statement by you, made under penalty of perjury, that
                the above information in your notice is accurate and that you
                are the copyright owner or authorized to act on the copyright
                owner&apos;s behalf.
              </p>
            </div>
            <p className='text-white/80 text-sm lg:text-base mt-4'>
              Contact information for Pixery&apos;s Copyright Agent for notice
              of claims of copyright infringement is as follows:
              support@pixerylabs.com. Pixery may, in appropriate circumstances
              and at its discretion, disable and/or terminate the accounts of
              Users.
            </p>
          </div>

          {/* Violations */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Violations
            </h2>
            <p className='text-white/80 text-sm lg:text-base'>
              Please report any violations of the Services to us:
              support@pixerylabs.com.
            </p>
          </div>

          {/* Updates to this Policy */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Updates to this Policy
            </h2>
            <p className='text-white/80 text-sm lg:text-base'>
              We reserve the right to modify this Policy from time to time. If
              we make any changes to this Policy, we will change the &quot;Last
              Revision&quot; date below and will post the updated Policy on this
              page.
            </p>
          </div>

          {/* Contact & Updates */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-4'>
              Contact & Updates
            </h2>
            <p className='text-white/80 text-sm lg:text-base mb-4'>
              For questions about these Terms of Service, please contact us:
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
                This Policy was last revised on, and effective as of 16 April
                2024.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
