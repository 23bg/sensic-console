
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ROUTES from "@/routes/constants-routes";

export default function HelpCenterScreen() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Help Center */}
      <Card>
        <CardHeader>
          <CardTitle>Help Center</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300">
            Find answers to your questions or get in touch with us.
          </p>
          <div className="flex gap-4 mt-4">
            <Link to={ROUTES.FAQs}>
              <Button variant="outline">FAQs</Button>
            </Link>
            <Link to={ROUTES.CONTACT}>
              <Button>Contact Support</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
