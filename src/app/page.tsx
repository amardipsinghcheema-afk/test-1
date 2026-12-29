import { HomepageClientShell } from "@/components/home/HomepageClientShell";
import { getHomepageData } from "@/lib/homepage/getHomepageData";

export const revalidate = 60;

export default async function HomePage() {
  const homepageData = await getHomepageData();
  return <HomepageClientShell data={homepageData} />;
}
