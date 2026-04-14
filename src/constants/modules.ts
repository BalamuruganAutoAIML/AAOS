import { Module } from '../types';

export const MODULES: Module[] = [
  {
    id: 'intro',
    title: 'Introduction to AAOS',
    description: 'Understand the core architecture of Android Automotive OS.',
    lessons: [
      {
        id: 'what-is-aaos',
        title: 'What is AAOS?',
        type: 'theory',
        content: `Android Automotive OS (AAOS) is a full Android operating system that runs directly on the vehicle's hardware. Unlike Android Auto, which is a projection from a phone, AAOS is the car's primary infotainment system.

Key differences:
- **Direct Access**: AAOS has direct access to vehicle hardware (VHAL).
- **Standalone**: No phone required.
- **Customizable**: OEMs can build their own HMI (Human Machine Interface).`,
      },
      {
        id: 'aaos-stack',
        title: 'The AAOS Stack',
        type: 'theory',
        content: `The AAOS stack consists of several layers:
1. **Applications**: Car-specific apps (Media, HVAC, Navigation).
2. **Car API**: Specialized APIs for vehicle functions.
3. **Car Service**: Manages car-specific logic.
4. **VHAL (Vehicle HAL)**: The interface between Android and the vehicle's proprietary network (CAN, LIN, Ethernet).`,
      },
    ],
  },
  {
    id: 'vhal',
    title: 'Vehicle HAL (VHAL)',
    description: 'Learn how Android communicates with vehicle hardware.',
    lessons: [
      {
        id: 'vhal-basics',
        title: 'VHAL Basics',
        type: 'theory',
        content: `The Vehicle Hardware Abstraction Layer (VHAL) is the bridge between the Android framework and the vehicle's hardware. It uses properties (VehicleProperty) to represent data like speed, gear, and temperature.`,
      },
      {
        id: 'vhal-properties',
        title: 'Vehicle Properties',
        type: 'interactive',
        interactiveType: 'vhal',
        content: `Try interacting with the VHAL simulator. Change the properties and see how the system reacts.`,
      },
    ],
  },
  {
    id: 'car-app-library',
    title: 'Car App Library',
    description: 'Building apps for the road using the Car App Library.',
    lessons: [
      {
        id: 'templates',
        title: 'Template-based Design',
        type: 'theory',
        content: `To ensure driver safety, Android Automotive uses a template-based system for third-party apps. This prevents developers from creating distracting UIs.`,
      },
      {
        id: 'manifest-setup',
        title: 'Manifest Configuration',
        type: 'code',
        content: `To build a car app, you must declare specific permissions and services in your AndroidManifest.xml.`,
        codeSnippet: `<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.carapp">
    <uses-feature
        android:name="android.hardware.type.automotive"
        android:required="true" />
    <application>
        <service
            android:name=".MyCarAppService"
            android:exported="true">
            <intent-filter>
                <action android:name="androidx.car.app.CarAppService" />
            </intent-filter>
        </service>
    </application>
</manifest>`,
      },
    ],
  },
];
