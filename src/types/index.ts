export default interface IntegrationTypes {
    _id: string;
    integrationName: string;
    apiKey: string;
    type: string;
  }

export interface LocationDataTypes {
  lat: number;
  lng: number;
  accuracy?: number;
}

export interface DeviceReadingTypes {
  device_id: string;        
  timestamp: string;        
  pm2_5?: number;          
  pm10?: number;           
  co2?: number;           
  temperature?: number;    
  humidity?: number;       
  battery_level?: number;  
  signal_strength?: number; 
  firmware_version?: string; 
  location?: LocationDataTypes;
}


export interface LoginTypes {
  email: string;
  password: string;
}

export interface SignUpTypes {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  otp: string;
}
