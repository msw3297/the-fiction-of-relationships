export default function Contact() {
  const emailCode = 
    "&#106;&#105;&#109;&#115;&#119;&#101;&#101;&#116;&#109;&#097;&#110;&#046;&#112;&#101;&#114;&#115;&#111;&#110;&#097;&#108;&#064;&#103;&#109;&#097;&#105;&#108;&#046;&#099;&#111;&#109;";
  
    return (
    <div className="
        flex items-center justify-center
      "
    >
      <a 
        href={`mailto:${emailCode}`}
        dangerouslySetInnerHTML={{__html: "Email Me"}}
        className="
          font-alegreya
          text-(--highlight-text-color)
        "
      />
    </div>
  )
}