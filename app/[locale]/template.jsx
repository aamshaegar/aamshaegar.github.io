import FadeComponent from "@/components/beautiful/fade-component";

// The page fades in and rises slightly when it opens
export default function Template({ children }) {
    return <FadeComponent duration={500} rise={12}>{children}</FadeComponent>;
}
