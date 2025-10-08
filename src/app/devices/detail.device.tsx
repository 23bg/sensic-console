"use client";

import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  XCircle,
  Pencil,
  Trash,
  CircuitBoard,
  MapPin,
  Battery,
  Wifi,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { useAppDispatch, useAppSelector } from "@/hooks/redux.hook";
import { fetchDeviceById } from "@/store/device.store";

export default function DetailDeviceScreen() {
  const { deviceId } = useParams<{ deviceId: string }>();
  const dispatch = useAppDispatch();

  const { currentDevice: device, loading, error } = useAppSelector(
    (state) => state.device
  );

  useEffect(() => {
    if (deviceId) dispatch(fetchDeviceById(deviceId));
  }, [deviceId, dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!device) return <div>No device found</div>;

  return (
    <div className="space-y-6 p-4">
      {/* Device Details Card */}
      <Card className="shadow-lg rounded-xl border border-zinc-200 dark:border-zinc-700 dark:bg-zinc-900">
        <CardHeader className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Avatar className="bg-zinc-100 dark:bg-zinc-800 h-14 w-14 rounded-full flex justify-center items-center">
              <CircuitBoard className="w-6 h-6 text-blue-500" />
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {device.deviceName}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {device.deviceType?.toUpperCase() || "Unknown"}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="icon" variant="ghost">
              <Pencil className="text-blue-500" />
            </Button>
            <Button size="icon" variant="ghost">
              <Trash className="text-red-500" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="grid grid-cols-2 gap-6 py-4">
          {/* Status */}
          <div className="flex items-center gap-2">
            {device.status === "active" ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500" />
            )}
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Status: {device.status}
            </span>
          </div>

          {/* Last Seen */}
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-500" />
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Last Seen: {new Date(device.lastSeen).toLocaleString()}
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-500" />
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {device.location?.address || "No location available"}
            </span>
          </div>

          {/* Battery */}
          <div className="flex items-center gap-2">
            <Battery className="w-5 h-5 text-green-500" />
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Battery: {device.specifications?.battery || "N/A"}
            </span>
          </div>

          {/* Connectivity */}
          <div className="flex items-center gap-2">
            <Wifi className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Connectivity: {device.specifications?.connectivity || "N/A"}
            </span>
          </div>

          {/* Timestamps */}
          <div className="flex flex-col gap-1 col-span-2">
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Device ID: <strong>{device.deviceId}</strong>
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Created At: {new Date(device.createdAt).toLocaleString()}
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Updated At: {new Date(device.updatedAt).toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Device Readings */}
      <Card className="shadow-lg rounded-xl border border-zinc-200 dark:border-zinc-700 dark:bg-zinc-900">
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Device Readings
          </h3>
        </CardHeader>
        <CardContent className="max-h-96 overflow-y-auto bg-black p-4 rounded-xl">
          <p className="text-gray-400">Coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
