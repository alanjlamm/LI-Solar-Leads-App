import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Long Island Solar Lead Generator – Google Sheets Compatible Version
 * FIXES:
 * - Uses no-cors mode to avoid Google Apps Script CORS errors
 * - Sends data in a way Apps Script reliably accepts
 * - Front-end validation + sanitization
 */

export default function SolarLeadGeneratorApp() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [lead, setLead] = useState({
    zip: "",
    homeowner: "",
    bill: "",
    roof: "",
    name: "",
    phone: "",
    email: "",
  });

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzkf4JYaX6bC7M3rzKAcof9L8mHDSOxHyrLgZjjrwVG7AB9ZOiL7iU8VhjiDg2pKJsPww/exec";

  const nextStep = () => setStep((prev) => prev + 1);

  const sanitize = (value) => {
    if (!value || value.trim() === "") return "N/A";
    return value.trim();
  };

  const validateBeforeSubmit = () => {
    if (!lead.zip || !lead.homeowner || !lead.name || !lead.phone) {
      setError("Please complete all required fields before continuing.");
      return false;
    }
    return true;
  };

  const sendLeadToGoogleSheets = async () => {
    if (!validateBeforeSubmit()) return false;

    setLoading(true);
    setError("");

    const payload = {
      zip: sanitize(lead.zip),
      homeowner: sanitize(lead.homeowner),
      bill: sanitize(lead.bill),
      roof: sanitize(lead.roof),
      name: sanitize(lead.name),
      phone: sanitize(lead.phone),
      email: sanitize(lead.email),
      source: "LI Solar App",
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // IMPORTANT: avoids CORS failure with Apps Script
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log("Lead sent to Google Sheets (no-cors mode)", payload);
      return true; // assume success because no-cors gives opaque response
    } catch (error) {
      console.error("Google Sheets submission error:", error);
      setError("There was an issue saving your info. Please try again or call directly.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f2f2a] flex items-center justify-center p-4">
      <Card className="w-full max-w-xl shadow-2xl rounded-2xl bg-[#0f2f2a] border-none">
        <CardContent className="p-6 space-y-6 text-white">

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h1 className="text-3xl md:text-4xl font-extrabold text-center leading-tight">
                GET SOLAR INSTALLED FOR FREE & ROOF REPAIRED / REPLACED AT COST
              </h1>

              <div className="flex justify-center">
                <span className="bg-white text-[#0f2f2a] px-4 py-2 rounded-full text-sm font-semibold">
                  SPECIAL PROGRAM – LONG ISLAND HOMEOWNERS ONLY
                </span>
              </div>

              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                  alt="Solar home"
                  className="w-full object-cover"
                />
              </div>

              <p className="text-center text-yellow-400 text-xl font-semibold">
                To check eligibility, get started below
              </p>

              <Button className="w-full text-lg font-bold" onClick={nextStep}>
                Check Eligibility
              </Button>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h2 className="text-2xl font-bold text-center">Quick Eligibility Check</h2>
              <Input placeholder="ZIP Code *" onChange={(e) => setLead({ ...lead, zip: e.target.value })} />
              <div className="space-y-2">
                <p className="text-sm font-semibold">Do you own the home? *</p>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="homeowner" value="Yes" onChange={(e) => setLead({ ...lead, homeowner: e.target.value })} />
                  <span>Yes</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="homeowner" value="No" onChange={(e) => setLead({ ...lead, homeowner: e.target.value })} />
                  <span>No</span>
                </label>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold">Average Monthly Electric Bill</p>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="bill" value="$100-$200" onChange={(e) => setLead({ ...lead, bill: e.target.value })} />
                  <span>$100–$200</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="bill" value="$200-$300" onChange={(e) => setLead({ ...lead, bill: e.target.value })} />
                  <span>$200–$300</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="bill" value="$300+" onChange={(e) => setLead({ ...lead, bill: e.target.value })} />
                  <span>$300 or more</span>
                </label>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold">Approximate Roof Age</p>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="roof" value="0-5 years" onChange={(e) => setLead({ ...lead, roof: e.target.value })} />
                  <span>0–5 years</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="roof" value="6-10 years" onChange={(e) => setLead({ ...lead, roof: e.target.value })} />
                  <span>6–10 years</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="roof" value="11-20 years" onChange={(e) => setLead({ ...lead, roof: e.target.value })} />
                  <span>11–20 years</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="roof" value="20+ years" onChange={(e) => setLead({ ...lead, roof: e.target.value })} />
                  <span>20+ years</span>
                </label>
              </div>
              <Button className="w-full" onClick={nextStep}>Continue</Button>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <h2 className="text-2xl font-bold text-center">Your Contact Info</h2>
              <Input placeholder="Full Name *" onChange={(e) => setLead({ ...lead, name: e.target.value })} />
              <Input placeholder="Phone Number *" onChange={(e) => setLead({ ...lead, phone: e.target.value })} />
              <Input placeholder="Email Address" onChange={(e) => setLead({ ...lead, email: e.target.value })} />

              {error && (
                <p className="text-sm text-red-400 text-center font-semibold">
                  {error}
                </p>
              )}

              <Button
                className="w-full"
                disabled={loading}
                onClick={async () => {
                  const success = await sendLeadToGoogleSheets();
                  if (success) nextStep();
                }}
              >
                {loading ? "Saving..." : "See Next Step"}
              </Button>
            </>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <>
              <h2 className="text-2xl font-bold text-center text-yellow-400">You’re a Potential Fit</h2>
              <p className="text-center">
                The next step is a <strong>2–5 minute confirmation call</strong> with a local solar advisor.
              </p>
              <ul className="text-sm list-disc pl-5 space-y-1">
                <li>Confirm home eligibility</li>
                <li>Review roof options (including roof replacement at cost)</li>
                <li>Determine if a full solar review makes sense</li>
              </ul>
              <p className="text-xs opacity-70 text-center">Not all homes qualify. No sales pressure.</p>
              <a href="tel:15166100396">
                <Button className="w-full text-lg font-bold">📞 Call Now to Confirm</Button>
              </a>
              <p className="text-xs text-center opacity-60">Can’t talk right now? We’ll text you to schedule a time.</p>
            </>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
