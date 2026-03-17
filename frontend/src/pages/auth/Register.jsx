import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function Register() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [pendingApproval, setPendingApproval] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const result = await register(name, email, password, role);
      if (result.pendingApproval) {
        setPendingApproval(true);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Show pending approval message for instructors
  if (pendingApproval) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
        <Card className="w-full max-w-[450px] shadow-sm border-slate-200">
          <CardHeader className="space-y-2 text-center pt-8 pb-6">
            <div className="mx-auto w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-2">
              <span className="text-3xl">⏳</span>
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
              Account Pending Approval
            </CardTitle>
            <CardDescription className="text-slate-500">
              Your instructor account has been created successfully. An admin
              will review and approve your account shortly.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex justify-center pb-8 pt-2">
            <Link to="/login">
              <Button variant="outline">Go to Login</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-[450px] shadow-sm border-slate-200">
        <CardHeader className="space-y-2 text-center pt-8 pb-6">
          <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
            Create Your StudyBuddy Account
          </CardTitle>
          <CardDescription className="text-slate-500">
            Join and start your adaptive learning journey.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md border border-red-200">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-slate-700"
              >
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Sam Smith"
                className="bg-white"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-slate-700"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                className="bg-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-slate-700"
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                className="bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="confirmPassword"
                className="text-sm font-medium text-slate-700"
              >
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                className="bg-white"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-3 pt-2">
              <Label className="text-sm font-medium text-slate-700">
                I am a...
              </Label>
              <RadioGroup
                value={role}
                onValueChange={setRole}
                className="flex flex-col space-y-1 sm:flex-row sm:space-x-4 sm:space-y-0"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="role-student" />
                  <Label
                    htmlFor="role-student"
                    className="font-normal cursor-pointer"
                  >
                    Student
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="instructor" id="role-instructor" />
                  <Label
                    htmlFor="role-instructor"
                    className="font-normal cursor-pointer"
                  >
                    Instructor
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button className="w-full mt-4" size="lg" disabled={loading}>
              {loading ? "Creating account..." : "Register"}
            </Button>
          </CardContent>
        </form>

        <CardFooter className="flex justify-center pb-8 pt-2">
          <p className="text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-primary hover:text-primary/90 hover:underline transition-colors"
            >
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
