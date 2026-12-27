import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing } from "@/components/closing";
import { OrderLink } from "@/components/order-link";
import { PhotoMenu } from "@/components/photo-menu";
import { PracticalInfo } from "@/components/practical-info";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SizeLineup } from "@/components/size-lineup";
import { StructuredData } from "@/components/structured-data";
import { Text } from "@/components/text";
import { navigation } from "@/config/navigation";
import { specialties, type Specialty } from "@/config/specialties";
import { baguette, broche } from "@/config/visuals";

// Seules les pages de src/config/specialties.ts existent ; toute autre adresse est une 404.
export const dynamicParams = false;

export const generateStaticParams = () =>
  specialties.map(({ slug }) => ({ specialty: slug }));

type Props = PageProps<"/[specialty]">;

async function getSpecialty({ params }: Props) {
  const { specialty: slug } = await params;
  return specialties.find((specialty) => specialty.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description } = await getSpecialty(props);
  return { title: { absolute: title }, description, alternates: { canonical: `/${slug}` } };
}

const sectionTitle = "titre text-[min(11.5vw,3.25rem)] sm:text-6xl lg:text-7xl";

export default async function SpecialtyPage(props: Props) {
  const specialty = await getSpecialty(props);
  const { slug, label, groups, feature, questions } = specialty;
  const pictured = groups.at(-1)?.items?.some((item) => item.photos);

  return (
    <>
      <StructuredData page={{ slug, label }} />
      <SiteHeader links={navigation} />

      <main id="contenu" tabIndex={-1} className="outline-none">
        <Intro specialty={specialty} />

        <section className="overflow-x-clip">
          <div className="page space-y-16 pt-16 pb-24 lg:space-y-24 lg:pt-24 lg:pb-36">
            {groups.map(({ title, items, sizes }) => (
              <div key={title}>
                <h2 className={sectionTitle}>{title}</h2>
                {sizes ? (
                  <SizeLineup sizes={sizes} />
                ) : items.some((item) => item.photos) ? (
                  <PhotoMenu items={items} />
                ) : (
                  <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-y-12">
                    {items.map((item) => (
                      <li key={item.name} className="border-t border-lin/20 pt-5">
                        <h3 className="titre text-3xl text-or lg:text-4xl">{item.name}</h3>
                        {item.text && (
                          <p className="mt-2 max-w-sm text-balance text-cendre sm:text-lg">
                            <Text>{item.text}</Text>
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <div className={pictured ? "text-center" : ""}>
              <OrderLink className="w-full px-5 py-3.5 text-lg sm:w-auto sm:px-7" />
            </div>
          </div>
        </section>

        {feature && (
          <section
            id={feature.id}
            className="page grid items-center gap-x-16 gap-y-6 overflow-x-clip pb-24 lg:grid-cols-2 lg:pb-36"
          >
            <div className="halo isolate">
              <Image
                src={feature.image}
                alt={feature.alt}
                sizes="(min-width: 1536px) 690px, (min-width: 1024px) 46vw, 75vw"
                className="monte h-auto w-full"
              />
            </div>
            <div>
              <h2 className={sectionTitle}>{feature.title}</h2>
              <p className="mt-6 max-w-lg text-lg text-balance text-cendre lg:text-xl">
                <Text>{feature.text}</Text>
              </p>
            </div>
          </section>
        )}

        <section className="bg-or text-noir">
          <div className="page py-20 lg:py-28">
            <h2 className={sectionTitle}>Bon à savoir</h2>
            <div className="mt-10 grid gap-x-12 gap-y-9 lg:mt-14 lg:grid-cols-3">
              {questions.map(({ question, answer }) => (
                <div key={question} className="border-t-2 border-noir pt-5">
                  <h3 className="text-xl leading-snug font-bold text-balance lg:text-2xl">
                    <Text>{question}</Text>
                  </h3>
                  <p className="mt-3 max-w-prose text-lg text-balance">
                    <Text>{answer}</Text>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Others current={slug} />
        <PracticalInfo />
        <Closing visual={slug === "kebab-cholet" ? baguette : broche} />
      </main>

      <SiteFooter />
    </>
  );
}

/** Haut de page : le nom du plat en très grand, et le plat posé devant. */
function Intro({ specialty }: { specialty: Specialty }) {
  const { label, heading, intro, image, alt } = specialty;

  return (
    <section className="relative isolate overflow-x-clip pt-20 lg:pt-28">
      <div className="page grid large:grid-cols-[1fr_1.05fr] large:grid-rows-[auto_auto_1fr] large:gap-x-6">
        <nav aria-label="Fil d’Ariane" className="text-cendre large:self-end">
          <ol className="flex gap-x-2">
            <li>
              <Link href="/" className="inline-block py-2.5 transition-colors hover:text-or">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true" className="py-2.5">
              /
            </li>
            <li aria-current="page" className="py-2.5 text-lin">
              {label}
            </li>
          </ol>
        </nav>
        <h1 className="titre mt-2 text-[min(15.4vw,7rem)] leading-[0.86] large:text-[min(7.6vw,9rem)]">
          {heading.map((line, i) => (
            <span
              key={line}
              className={`block whitespace-nowrap ${i < heading.length - 1 ? "text-or" : ""}`}
            >
              {line}{" "}
            </span>
          ))}
        </h1>
        <div className="halo -mt-[3vw] ml-auto w-[94%] max-w-3xl large:col-start-2 large:row-span-3 large:row-start-1 large:mt-0 large:w-full large:self-center">
          <Image
            src={image}
            alt={alt}
            sizes="(min-width: 1536px) 740px, (min-width: 640px) 50vw, 70vw"
            preload
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>
        <div className="large:pb-10">
          <p className="mt-2 max-w-md text-lg text-balance large:mt-8 lg:text-xl lg:leading-relaxed">
            <Text>{intro}</Text>
          </p>
          <OrderLink className="mt-7 w-full px-5 py-3.5 text-lg sm:w-auto sm:px-7" />
        </div>
      </div>
    </section>
  );
}

/** Les autres spécialités, à parcourir en photo. */
function Others({ current }: { current: string }) {
  return (
    <section className="page overflow-x-clip py-24 lg:py-32">
      <h2 className={sectionTitle}>Et aussi chez Quai’Z</h2>
      <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
        {specialties
          .filter(({ slug }) => slug !== current)
          .map(({ slug, label, image }) => (
            <li key={slug} className="isolate">
              <Link href={`/${slug}`} className="group flex h-full flex-col justify-between">
                <span className="titre text-[min(10vw,3.25rem)] text-or transition-colors group-hover:text-lin lg:text-[min(4.4vw,4.25rem)]">
                  {label}
                </span>
                <Image
                  src={image}
                  alt=""
                  sizes="(min-width: 1024px) 23vw, 42vw"
                  className="-mt-[4%] h-auto w-full transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
