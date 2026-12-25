import { ProfilePage, type ProfileProps, profileMetadata, profileParams } from "@/components/team/profile-page";

// Every profile is built ahead; only an unknown name waits for the server, to answer 404.
export const instant = false;
export const generateStaticParams = profileParams;
export const generateMetadata = (props: ProfileProps) => profileMetadata("en", props);

export default function Page(props: ProfileProps) {
  return <ProfilePage locale="en" {...props} />;
}
