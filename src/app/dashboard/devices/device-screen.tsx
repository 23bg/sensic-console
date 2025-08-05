import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { DeviceModal } from "@/components/dashboard/DeviceModal";

import {
  PlusCircle,
  Loader2,
  ArrowUpRight,
  CircuitBoard,
} from "lucide-react";
import {
  Card,

  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Link } from "react-router-dom"; // ✅ React Router
import { toast, ToastContainer } from "react-toastify"; // ✅ Toast for React
import "react-toastify/dist/ReactToastify.css";
import ROUTES from "@/routes/constants-routes";

interface Device {
  _id: string;
  deviceName: string;
  deviceType: string;
  lastUsed?: string;
  isActive: boolean;
  lastConnected?: string;
  isTrusted: boolean;
}

export default function DeviceScreen() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isAddingNewDevice, setIsAddingNewDevice] = useState(false);

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const response = await fetch("https://imrabo.onrender.com/device", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch devices");

        const data = await response.json();
        setDevices(data.devices);
      } catch (error) {
        console.error("Error fetching devices:", error);
        toast.error("Failed to fetch devices.");
      } finally {
        setLoading(false);
      }
    };

    fetchDevices();
  }, []);

  const handleSaveDevice = async (device: Device) => {
    setSaving(true);
    setIsAddingNewDevice(true);
    try {
      const sendData = {
        deviceName: device.deviceName,
        deviceType: device.deviceType,
      };

      const method = selectedDevice ? "PUT" : "POST";
      const response = await fetch(
        `https://imrabo.onrender.com/device${
          selectedDevice ? `/${selectedDevice._id}` : ""
        }`,
        {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
          body: JSON.stringify(sendData),
        }
      );

      if (!response.ok) throw new Error("Failed to save device");

      const updatedDevice = await response.json();

      setDevices((prev) =>
        method === "POST"
          ? [...prev, updatedDevice]
          : prev.map((d) =>
              d._id === updatedDevice._id ? updatedDevice : d
            )
      );

      setIsModalOpen(false);
      setSelectedDevice(null);
      toast.success(
        `${device.deviceName} has been ${
          method === "POST" ? "added" : "updated"
        } successfully!`
      );

      setTimeout(() => {
        setIsAddingNewDevice(false);
      }, 2000);
    } catch (error) {
      console.error("Error saving device:", error);
      toast.error("Failed to save the device.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDevice = async () => {
    setSaving(true);
    try {
      const response = await fetch(
        `https://imrabo.onrender.com/device/${selectedDevice?._id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to delete device");

      setDevices((prev) =>
        prev.filter((device) => device._id !== selectedDevice?._id)
      );
      setIsDeleteOpen(false);
      setSelectedDevice(null);
      toast.success(`${selectedDevice?.deviceName} has been deleted!`);
    } catch (error) {
      console.error("Error deleting device:", error);
      toast.error("Failed to delete the device.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 md:p-6 min-h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center w-full">
        <div>
          <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
            Device Management
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Manage and monitor your connected devices.
          </p>
        </div>

        <Button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-500 dark:bg-blue-500 dark:text-white dark:hover:bg-blue-400 transition-colors w-full sm:w-32"
        >
          <PlusCircle className="w-4 h-4" /> Add Device
        </Button>
      </div>

      {/* Devices Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array(9)
            .fill(0)
            .map((_, index) => (
              <Card
                key={index}
                className="p-4 animate-pulse shadow-md border border-zinc-200 dark:border-zinc-500 bg-zinc-100 dark:bg-zinc-700"
              >
                <CardHeader>
                  <div className="h-4 bg-zinc-300 dark:bg-zinc-600 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-zinc-200 dark:bg-zinc-500 rounded w-1/2"></div>
                </CardHeader>
                <CardFooter className="flex justify-end space-x-2">
                  <div className="w-8 h-8 bg-zinc-200 dark:bg-zinc-600 rounded"></div>
                  <div className="w-8 h-8 bg-zinc-200 dark:bg-zinc-600 rounded"></div>
                </CardFooter>
              </Card>
            ))}
        </div>
      ) : devices.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center space-y-4 min-h-full">
          <p className="text-zinc-600 dark:text-zinc-400">
            No devices found. Start by adding a new device.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.map((device) => (
            <Card
              key={device._id}
              className="hover:shadow-lg hover:bg-zinc-50 dark:hover:bg-zinc-950 transition cursor-pointer bg-white dark:bg-zinc-900 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800"
            >
              <CardHeader className="flex flex-col items-center text-center">
                <div className="flex justify-between items-center w-full">
                  <div className="flex justify-center items-center">
                    <Avatar className="flex justify-center items-center bg-zinc-100 dark:bg-zinc-800 shadow border border-zinc-200 dark:border-zinc-800 h-12 w-12">
                      <CircuitBoard className="w-5 h-5 text-blue-500" />
                    </Avatar>
                    <div className="text-start pl-3.5">
                      <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                        {device.deviceName}
                      </h2>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {device.deviceName ? device.deviceType.toUpperCase() : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link to={ROUTES.DEVICES_DETAIL}>
                      <Button size="icon" variant="ghost">
                        <ArrowUpRight className="text-blue-500" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardHeader>
              <CardFooter className="flex flex-col justify-center items-start gap-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Last Used: {device.lastUsed}
                  </p>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {isAddingNewDevice && (
        <div className="flex justify-center items-center">
          <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
        </div>
      )}

      {isModalOpen && (
        <DeviceModal
          onAdd={handleSaveDevice}
          initialData={selectedDevice}
          isEdit={!!selectedDevice}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedDevice(null);
          }}
        />
      )}

      <ToastContainer position="top-center" />
    </div>
  );
}
