import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default async function AccountPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get initials from email
  const getInitials = (email: string) => {
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Account</h1>
        <p className="text-gray-600 mt-2">
          Manage your account information and preferences.
        </p>
      </div>

      {/* Profile Section */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>
            Update your profile details and manage your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback className="text-lg">
                {user?.email ? getInitials(user.email) : "UN"}
              </AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm">
                Change Photo
              </Button>
              <p className="text-sm text-gray-600 mt-1">
                JPG, GIF or PNG. 1MB max.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="first-name">First Name</Label>
              <Input
                type="text"
                id="first-name"
                placeholder="Enter your first name"
              />
            </div>

            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="last-name">Last Name</Label>
              <Input
                type="text"
                id="last-name"
                placeholder="Enter your last name"
              />
            </div>
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="email">Email Address</Label>
            <Input type="email" id="email" value={user?.email || ""} disabled />
            <p className="text-sm text-gray-600">
              Your email address is verified and cannot be changed.
            </p>
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="bio">Bio</Label>
            <Input
              type="text"
              id="bio"
              placeholder="Tell us a little about yourself"
            />
          </div>

          <Button>Update Profile</Button>
        </CardContent>
      </Card>

      <Separator />

      {/* Account Status */}
      <Card>
        <CardHeader>
          <CardTitle>Account Status</CardTitle>
          <CardDescription>
            Your current account information and status.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base font-medium">Account Type</Label>
              <p className="text-sm text-gray-600">Current subscription plan</p>
            </div>
            <Badge variant="secondary">Free Plan</Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base font-medium">Member Since</Label>
              <p className="text-sm text-gray-600">Account creation date</p>
            </div>
            <span className="text-sm text-gray-900">
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString()
                : "Unknown"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base font-medium">Email Verified</Label>
              <p className="text-sm text-gray-600">Email verification status</p>
            </div>
            <Badge
              className={
                user?.email_confirmed_at
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }
            >
              {user?.email_confirmed_at ? "Verified" : "Pending"}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base font-medium">Last Sign In</Label>
              <p className="text-sm text-gray-600">Most recent login</p>
            </div>
            <span className="text-sm text-gray-900">
              {user?.last_sign_in_at
                ? new Date(user.last_sign_in_at).toLocaleDateString()
                : "Unknown"}
            </span>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>
            Actions that cannot be undone. Please be careful.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base font-medium">Delete Account</Label>
              <p className="text-sm text-gray-600">
                Permanently delete your account and all data
              </p>
            </div>
            <Button variant="destructive" size="sm">
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
