import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function MainCard() {
  return (
    <div className={`${styles.mainCard}`}>
      <img
        src="/selfie.png"
        alt="Jason Ho's selfie"
        width={200}
        height={200}
        className={`${styles.selfie}`}
      />
      <div>
        <div>
          <h3>intro</h3>
          <ul>
            <li>My name is jason ho</li>
            <li>
              I am a programmer and my throwaway projects are on{" "}
              <Link
                href="https://github.com/cod1r"
                style={{
                  color: "transparent",
                  backgroundImage: "linear-gradient(#e66465, #9198e5)",
                  backgroundClip: "text",
                }}
              >
                github
              </Link>
            </li>
            <li>
              {" "}
              my{" "}
              <Link
                href="/jason-ho-resume-2026.pdf"
                style={{
                  color: "transparent",
                  backgroundImage: "linear-gradient(#e66465, #9198e5)",
                  backgroundClip: "text",
                }}
              >
                cv
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>random old blog posts</h3>
          <div>
            <ul>
              <li>
                <Link href="/blog/firstpost">first post</Link>
              </li>
              <li>
                <Link href="/blog/secondpost">second post</Link>
              </li>
              <li>
                <Link href="/blog/change-of-base-formula">
                  change of base formula
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Blog() {
  return (
    <div>
      <div>random blog posts</div>
      <ul>
        <li>hi</li>
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>jason ho's corner</title>
        <meta name="description" content="jason ho's website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div
        className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}
      >
        <MainCard />
      </div>
    </>
  );
}
