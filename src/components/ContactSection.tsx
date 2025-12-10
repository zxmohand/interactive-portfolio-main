import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TextField, Button } from "@mui/material";
import { Send } from "@mui/icons-material";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const ref = useRef(null);
  const form = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_vgyz01r",
        "template_4kgiemr",
        form.current!,
        "R7ojCT2tWtXkeQ_WR"
      )
      .then(
        () => {
          setLoading(false);
          toast.success(
            "Message sent successfully! I will get back to you soon."
          );
          setFormData({ name: "", email: "", subject: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          toast.error("Failed to send message. Please try again.");
        }
      );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "hsl(var(--border))",
      },
      "&:hover fieldset": {
        borderColor: "hsl(var(--foreground))",
      },
      "&.Mui-focused fieldset": {
        borderColor: "hsl(var(--foreground))",
      },
    },
    "& .MuiInputLabel-root": {
      color: "hsl(var(--muted-foreground))",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "hsl(var(--foreground))",
    },
    "& .MuiOutlinedInput-input": {
      color: "hsl(var(--foreground))",
    },
  };

  return (
    <section id="contact" className="py-24 bg-background" ref={ref}>
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-title">Contact</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.2 }}
          className="text-center text-muted-foreground mb-12 max-w-xl mx-auto"
        >
          Have a question or want to work together? Drop me a message below and
          I'll get back to you as soon as possible.
        </motion.p>

        <motion.form
          ref={form}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <TextField
              fullWidth
              label="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              variant="outlined"
              sx={textFieldStyles}
            />
            <TextField
              fullWidth
              label="Your Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              variant="outlined"
              sx={textFieldStyles}
            />
          </div>

          <TextField
            fullWidth
            label="Subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            variant="outlined"
            sx={textFieldStyles}
          />

          <TextField
            fullWidth
            label="Your Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            multiline
            rows={5}
            variant="outlined"
            sx={textFieldStyles}
          />

          <motion.div
            className="flex justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              type="submit"
              variant="outlined"
              disabled={loading}
              endIcon={loading ? null : <Send />}
              sx={{
                borderColor: "hsl(var(--foreground))",
                color: "hsl(var(--foreground))",
                padding: "12px 32px",
                fontSize: "0.875rem",
                letterSpacing: "0.1em",
                "&:hover": {
                  backgroundColor: "hsl(var(--foreground))",
                  color: "hsl(var(--background))",
                  borderColor: "hsl(var(--foreground))",
                },
                "&.Mui-disabled": {
                  borderColor: "hsl(var(--muted))",
                  color: "hsl(var(--muted-foreground))",
                },
              }}
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
