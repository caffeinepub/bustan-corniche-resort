import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BedDouble,
  CalendarDays,
  ExternalLink,
  LogIn,
  LogOut,
  Save,
  Settings,
  Shield,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UserRole } from "../backend.d";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  eventType: string;
  guests: string;
  roomPreference: string;
  message: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

interface RoomData {
  id: string;
  name: string;
  available: boolean;
}

const defaultRooms: RoomData[] = [
  { id: "deluxe-1", name: "Deluxe A/C Room 101", available: true },
  { id: "deluxe-2", name: "Deluxe A/C Room 102", available: true },
  { id: "seaview-1", name: "Sea View Deluxe A/C Room 201", available: true },
  { id: "seaview-2", name: "Sea View Deluxe A/C Room 202", available: true },
];

export default function AdminPage() {
  const { login, clear, loginStatus, identity, isInitializing } =
    useInternetIdentity();
  const { actor } = useActor();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(false);
  const [becomingAdmin, setBecomingAdmin] = useState(false);

  // Social links state
  const [whatsappLink, setWhatsappLink] = useState(
    "https://wa.me/918848418881",
  );
  const [instagramLink, setInstagramLink] = useState(
    "https://instagram.com/bustancorniche",
  );
  const [phoneLink, setPhoneLink] = useState("tel:+918848418881");
  const [savingLinks, setSavingLinks] = useState(false);

  // Bookings state
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Rooms state
  const [rooms, setRooms] = useState<RoomData[]>(defaultRooms);

  useEffect(() => {
    const stored = localStorage.getItem("bustancorniche_bookings");
    if (stored) {
      try {
        setBookings(JSON.parse(stored));
      } catch {}
    }
    const storedRooms = localStorage.getItem("bustancorniche_rooms");
    if (storedRooms) {
      try {
        setRooms(JSON.parse(storedRooms));
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (actor && identity) {
      setChecking(true);
      actor
        .isCallerAdmin()
        .then((result) => {
          setIsAdmin(result);
          setChecking(false);
        })
        .catch(() => setChecking(false));
    }
  }, [actor, identity]);

  useEffect(() => {
    if (actor && isAdmin) {
      // Load social links from backend
    }
  }, [actor, isAdmin]);

  const handleBecomeAdmin = async () => {
    if (!actor || !identity) return;
    setBecomingAdmin(true);
    try {
      const principal = identity.getPrincipal();
      await actor.assignCallerUserRole(principal, UserRole.admin);
      setIsAdmin(true);
      toast.success("You are now an admin!");
    } catch {
      toast.error("Failed to become admin. Try again.");
    } finally {
      setBecomingAdmin(false);
    }
  };

  const handleSaveLinks = async () => {
    if (!actor) return;
    setSavingLinks(true);
    try {
      await actor.updateSiteSettings({
        socialLinks: [whatsappLink, instagramLink, phoneLink],
        otherSettings: "{}",
      });
      toast.success("Social links updated successfully!");
    } catch {
      toast.error("Failed to save links.");
    } finally {
      setSavingLinks(false);
    }
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("bustancorniche_bookings", JSON.stringify(updated));
    toast.success("Booking deleted.");
  };

  const handleStatusChange = (
    id: string,
    status: "pending" | "confirmed" | "cancelled",
  ) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(updated);
    localStorage.setItem("bustancorniche_bookings", JSON.stringify(updated));
    toast.success("Status updated.");
  };

  const handleToggleRoom = (id: string) => {
    const updated = rooms.map((r) =>
      r.id === id ? { ...r, available: !r.available } : r,
    );
    setRooms(updated);
    localStorage.setItem("bustancorniche_rooms", JSON.stringify(updated));
  };

  if (isInitializing) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--navy-deep)" }}
      >
        <p className="text-gold font-montserrat">Loading...</p>
      </div>
    );
  }

  if (!identity) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--navy-deep)" }}
      >
        <div
          className="text-center space-y-6 p-8 rounded-xl border max-w-md w-full mx-4"
          style={{
            backgroundColor: "var(--navy-card)",
            borderColor: "var(--gold-primary)",
          }}
        >
          <div className="flex justify-center">
            <Shield
              className="w-16 h-16 text-gold"
              style={{ color: "var(--gold-primary)" }}
            />
          </div>
          <h1
            className="font-playfair text-3xl font-bold"
            style={{ color: "var(--gold-primary)" }}
          >
            Admin Dashboard
          </h1>
          <p
            className="font-montserrat text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            BUSTAN CORNICHE Resort Management
          </p>
          <Button
            data-ocid="admin.login.button"
            onClick={() => login()}
            disabled={loginStatus === "logging-in"}
            className="w-full font-montserrat font-semibold uppercase tracking-widest text-sm py-3"
            style={{
              backgroundColor: "var(--gold-primary)",
              color: "var(--navy-deep)",
            }}
          >
            <LogIn className="w-4 h-4 mr-2" />
            {loginStatus === "logging-in"
              ? "Logging in..."
              : "Login with Internet Identity"}
          </Button>
          <a
            href="/"
            className="block text-sm underline font-montserrat"
            style={{ color: "var(--text-muted)" }}
          >
            ← Back to Resort Website
          </a>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--navy-deep)" }}
      >
        <p className="font-montserrat" style={{ color: "var(--gold-primary)" }}>
          Verifying admin access...
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--navy-deep)" }}
      >
        <div
          className="text-center space-y-6 p-8 rounded-xl border max-w-md w-full mx-4"
          style={{
            backgroundColor: "var(--navy-card)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <Shield
            className="w-12 h-12 mx-auto"
            style={{ color: "var(--gold-primary)" }}
          />
          <h2
            className="font-playfair text-2xl"
            style={{ color: "var(--text-primary)" }}
          >
            No Admin Access
          </h2>
          <p
            className="font-montserrat text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            You are logged in as:
          </p>
          <p
            className="font-montserrat text-xs break-all p-2 rounded"
            style={{
              backgroundColor: "var(--navy-mid)",
              color: "var(--text-muted)",
            }}
          >
            {identity.getPrincipal().toString()}
          </p>
          <Button
            data-ocid="admin.become_admin.button"
            onClick={handleBecomeAdmin}
            disabled={becomingAdmin}
            className="w-full font-montserrat uppercase tracking-widest text-sm"
            style={{
              backgroundColor: "var(--gold-primary)",
              color: "var(--navy-deep)",
            }}
          >
            {becomingAdmin ? "Setting up..." : "Become Super Admin"}
          </Button>
          <Button
            variant="outline"
            onClick={clear}
            className="w-full font-montserrat text-sm"
            data-ocid="admin.logout.button"
          >
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--navy-deep)" }}
    >
      {/* Dashboard Header */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: "var(--navy-mid)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1
              className="font-playfair text-xl font-bold"
              style={{ color: "var(--gold-primary)" }}
            >
              BUSTAN CORNICHE
            </h1>
            <p
              className="font-montserrat text-xs uppercase tracking-widest"
              style={{ color: "var(--text-muted)" }}
            >
              Admin Dashboard
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="admin.site.link"
            >
              <Button
                variant="outline"
                size="sm"
                className="font-montserrat text-xs uppercase tracking-wider"
              >
                <ExternalLink className="w-3 h-3 mr-1" /> View Site
              </Button>
            </a>
            <Button
              data-ocid="admin.logout.button"
              variant="outline"
              size="sm"
              onClick={clear}
              className="font-montserrat text-xs uppercase tracking-wider"
            >
              <LogOut className="w-3 h-3 mr-1" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="social" className="space-y-6">
          <TabsList
            className="font-montserrat"
            style={{ backgroundColor: "var(--navy-card)" }}
          >
            <TabsTrigger
              value="social"
              data-ocid="admin.social.tab"
              className="text-xs uppercase tracking-wider"
            >
              <Settings className="w-4 h-4 mr-2" /> Social Links
            </TabsTrigger>
            <TabsTrigger
              value="bookings"
              data-ocid="admin.bookings.tab"
              className="text-xs uppercase tracking-wider"
            >
              <CalendarDays className="w-4 h-4 mr-2" /> Bookings
            </TabsTrigger>
            <TabsTrigger
              value="rooms"
              data-ocid="admin.rooms.tab"
              className="text-xs uppercase tracking-wider"
            >
              <BedDouble className="w-4 h-4 mr-2" /> Rooms
            </TabsTrigger>
          </TabsList>

          {/* Social Links Tab */}
          <TabsContent value="social">
            <div
              className="rounded-xl border p-6 space-y-6"
              style={{
                backgroundColor: "var(--navy-card)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <h2
                className="font-playfair text-xl"
                style={{ color: "var(--gold-primary)" }}
              >
                Social Media Links
              </h2>
              <p
                className="font-montserrat text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                These links appear on the floating buttons and footer of the
                resort website.
              </p>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label
                    className="font-montserrat text-xs uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    WhatsApp URL
                  </Label>
                  <Input
                    data-ocid="admin.whatsapp.input"
                    value={whatsappLink}
                    onChange={(e) => setWhatsappLink(e.target.value)}
                    placeholder="https://wa.me/918848418881"
                    style={{
                      backgroundColor: "var(--navy-mid)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    className="font-montserrat text-xs uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Instagram URL
                  </Label>
                  <Input
                    data-ocid="admin.instagram.input"
                    value={instagramLink}
                    onChange={(e) => setInstagramLink(e.target.value)}
                    placeholder="https://instagram.com/bustancorniche"
                    style={{
                      backgroundColor: "var(--navy-mid)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    className="font-montserrat text-xs uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Phone Link (tel:)
                  </Label>
                  <Input
                    data-ocid="admin.phone.input"
                    value={phoneLink}
                    onChange={(e) => setPhoneLink(e.target.value)}
                    placeholder="tel:+918848418881"
                    style={{
                      backgroundColor: "var(--navy-mid)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <Button
                  data-ocid="admin.social.save_button"
                  onClick={handleSaveLinks}
                  disabled={savingLinks}
                  className="font-montserrat uppercase tracking-widest text-sm"
                  style={{
                    backgroundColor: "var(--gold-primary)",
                    color: "var(--navy-deep)",
                  }}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {savingLinks ? "Saving..." : "Save Links"}
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <div
              className="rounded-xl border"
              style={{
                backgroundColor: "var(--navy-card)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div
                className="p-6 border-b"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <h2
                  className="font-playfair text-xl"
                  style={{ color: "var(--gold-primary)" }}
                >
                  Booking Inquiries
                </h2>
                <p
                  className="font-montserrat text-sm mt-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {bookings.length} total inquiries
                </p>
              </div>
              {bookings.length === 0 ? (
                <div
                  data-ocid="bookings.empty_state"
                  className="p-12 text-center"
                >
                  <CalendarDays
                    className="w-12 h-12 mx-auto mb-4"
                    style={{ color: "var(--border-subtle)" }}
                  />
                  <p
                    className="font-montserrat"
                    style={{ color: "var(--text-muted)" }}
                  >
                    No bookings yet. Inquiries submitted through the website
                    will appear here.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow style={{ borderColor: "var(--border-subtle)" }}>
                        {[
                          "Name",
                          "Phone",
                          "Check-In",
                          "Check-Out",
                          "Event",
                          "Guests",
                          "Status",
                          "Actions",
                        ].map((h) => (
                          <TableHead
                            key={h}
                            className="font-montserrat text-xs uppercase tracking-wider"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {h}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.map((booking, idx) => (
                        <TableRow
                          key={booking.id}
                          data-ocid={`bookings.item.${idx + 1}`}
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <TableCell
                            className="font-montserrat text-sm"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {booking.name}
                          </TableCell>
                          <TableCell
                            className="font-montserrat text-sm"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {booking.phone}
                          </TableCell>
                          <TableCell
                            className="font-montserrat text-sm"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {booking.checkIn}
                          </TableCell>
                          <TableCell
                            className="font-montserrat text-sm"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {booking.checkOut}
                          </TableCell>
                          <TableCell
                            className="font-montserrat text-sm"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {booking.eventType}
                          </TableCell>
                          <TableCell
                            className="font-montserrat text-sm"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {booking.guests}
                          </TableCell>
                          <TableCell>
                            <Select
                              value={booking.status}
                              onValueChange={(v) =>
                                handleStatusChange(
                                  booking.id,
                                  v as "pending" | "confirmed" | "cancelled",
                                )
                              }
                            >
                              <SelectTrigger
                                data-ocid={`bookings.status.select.${idx + 1}`}
                                className="w-32 h-7 text-xs font-montserrat"
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="confirmed">
                                  Confirmed
                                </SelectItem>
                                <SelectItem value="cancelled">
                                  Cancelled
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Button
                              data-ocid={`bookings.delete_button.${idx + 1}`}
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteBooking(booking.id)}
                              className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Rooms Tab */}
          <TabsContent value="rooms">
            <div
              className="rounded-xl border p-6"
              style={{
                backgroundColor: "var(--navy-card)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <h2
                className="font-playfair text-xl mb-2"
                style={{ color: "var(--gold-primary)" }}
              >
                Room Availability
              </h2>
              <p
                className="font-montserrat text-sm mb-6"
                style={{ color: "var(--text-muted)" }}
              >
                Toggle availability for each room.
              </p>
              <div className="space-y-3">
                {rooms.map((room, idx) => (
                  <div
                    key={room.id}
                    data-ocid={`rooms.item.${idx + 1}`}
                    className="flex items-center justify-between p-4 rounded-lg border"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--navy-mid)",
                    }}
                  >
                    <div>
                      <p
                        className="font-montserrat font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {room.name}
                      </p>
                      <Badge
                        className={`font-montserrat text-xs mt-1 ${room.available ? "bg-green-700 text-white" : "bg-red-700 text-white"}`}
                      >
                        {room.available ? "Available" : "Unavailable"}
                      </Badge>
                    </div>
                    <Button
                      data-ocid={`rooms.toggle.${idx + 1}`}
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleRoom(room.id)}
                      className="font-montserrat text-xs uppercase tracking-wider"
                      style={{
                        borderColor: "var(--gold-primary)",
                        color: "var(--gold-primary)",
                      }}
                    >
                      {room.available ? "Mark Unavailable" : "Mark Available"}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
