import Image from "next/image";

const techStack: { alt_text: string; image_url: string; label: string }[] = [
  {
    alt_text: "Android mobile app development platform",
    label: "Android",
    image_url: "/image/logos/android.svg"
  },
  {
    alt_text: "iOS mobile app development",
    label: "iOS",
    image_url: "/image/logos/apple.svg"
  },
  {
    alt_text: "Android TV IPTV platform development",
    label: "Android TV",
    image_url: "/image/logos/android.svg"
  },
  {
    alt_text: "Apple TV OTT platform development",
    label: "Apple TV",
    image_url: "/image/logos/appletv.svg"
  },
  {
    alt_text: "Roku streaming platform development",
    label: "Roku",
    image_url: "/image/logos/roku.png"
  },
  {
    alt_text: "Samsung Tizen smart TV development",
    label: "Samsung Tizen",
    image_url: "/image/logos/tizen.png"
  },
  {
    alt_text: "LG webOS smart TV platform",
    label: "LG webOS",
    image_url: "/image/logos/lg.svg"
  },
  {
    alt_text: "Java enterprise software development",
    label: "Java",
    image_url: "/image/logos/java.png"
  },
  {
    alt_text: "Kotlin Android app development",
    label: "Kotlin",
    image_url: "/image/logos/kotlin.svg"
  },
  {
    alt_text: "Swift iOS app development",
    label: "Swift",
    image_url: "/image/logos/swift.svg"
  },
  {
    alt_text: "",
    label: "TypeScript",
    image_url: "/image/logos/typescript.svg"
  },
  {
    alt_text: "",
    label: "React",
    image_url: "/image/logos/react.svg"
  },
  {
    alt_text: "",
    label: "Next.js",
    image_url: "/image/logos/nextdotjs.svg"
  },
  {
    alt_text: "Node.js backend development",
    label: "Node.js",
    image_url: "/image/logos/nodedotjs.svg"
  },
  {
    alt_text: "",
    label: "Spring Boot",
    image_url: "/image/logos/springboot.svg"
  },
  {
    alt_text: "",
    label: "PostgreSQL",
    image_url: "/image/logos/postgresql.svg"
  },
  {
    alt_text: "",
    label: "MongoDB",
    image_url: "/image/logos/mongodb.svg"
  },
  {
    alt_text: "Firebase mobile backend services",
    label: "Firebase",
    image_url: "/image/logos/firebase.svg"
  },
  {
    alt_text: "AWS cloud infrastructure services",
    label: "AWS",
    image_url: "/image/logos/aws.png"
  },
  {
    alt_text: "Microsoft Azure cloud services",
    label: "Microsoft Azure",
    image_url: "/image/logos/azure.png"
  },
  {
    alt_text: "Google Cloud Platform services",
    label: "Google Cloud",
    image_url: "/image/logos/googlecloud.svg"
  },
  {
    alt_text: "Cloudflare CDN and security services",
    label: "Cloudflare",
    image_url: "/image/logos/cloudflare.svg"
  },
  {
    alt_text: "Flussonic streaming server technology",
    label: "Flussonic",
    image_url: "/image/logos/Artboard 41 copy 2.png"
  },
  {
    alt_text: "Nagra DRM content protection",
    label: "Nagra",
    image_url: "/image/logos/nagra.png"
  },
  {
    alt_text: "",
    label: "NVIDIA",
    image_url: "/image/logos/nvidia.svg"
  },
  {
    alt_text: "",
    label: "CUDA",
    image_url: "/image/logos/nvidia.svg"
  },
  {
    alt_text: "",
    label: "PyTorch",
    image_url: "/image/logos/pytorch.svg"
  },
  {
    alt_text: "",
    label: "Hugging Face",
    image_url: "/image/logos/huggingface.svg"
  },
  {
    alt_text: "",
    label: "TensorRT",
    image_url: "/image/logos/nvidia.svg"
  },
  {
    alt_text: "",
    label: "ONNX Runtime",
    image_url: "/image/logos/onnx.svg"
  }
];

export default function TechStack() {
  return (
    <section className="technology-section py-20 bg-muted/30">
      <div className="container max-w-7xl mx-auto">
        <div className="section-heading">
          <h2 className="text-3xl font-bold mb-4">Our Technology Stack for Software Development</h2>
          <p className="text-muted-foreground">
            We leverage cutting-edge technologies to deliver exceptional IPTV and OTT platform solutions, 
            mobile and web app development, and custom software development services across multiple platforms and devices.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 technology-grid">
          {techStack.map((tech) => (
            <div
              key={tech.label}
              className="flex flex-col items-center justify-center"
            >
              <div className="relative h-12 w-12">
                <Image
                  src={tech.image_url}
                  alt={tech.alt_text}
                  fill
                  className={`object-contain transition-[filter] duration-300 hover:brightness-110 ${tech.image_url.endsWith(".png") ? "scale-125" : ""}`}
                />
              </div>
              <span className="text-center text-sm font-semibold text-white">{tech.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
