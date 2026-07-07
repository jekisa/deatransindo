'use client';

import { useState } from 'react';
import ShipmentTable from '@/components/ShipmentTable';
import styles from './tracking.module.css';
import pageStyles from '../page.module.css';

export default function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [trackingError, setTrackingError] = useState('');

  const handleTracking = async (e) => {
    e.preventDefault();
    setIsTracking(true);
    setTrackingError('');
    setTrackingResult(null);

    try {
      const response = await fetch(
        `/api/tracking?tracking_number=${encodeURIComponent(trackingNumber)}`
      );
      const data = await response.json();

      if (response.ok && data.success) {
        const { shipment, history } = data.data;

        setTrackingResult({
          trackingNumber: shipment.trackingNumber,
          status: getStatusName(shipment.currentStatus),
          service: shipment.serviceName,
          origin: `${shipment.origin.city}, ${shipment.origin.country}`,
          originPort: shipment.origin.port,
          destination: `${shipment.destination.city}, ${shipment.destination.country}`,
          destinationPort: shipment.destination.port,
          destinationAddress: shipment.destination.address,
          currentLocation: shipment.destination.city,
          weight: shipment.details.weight,
          cargoDescription: shipment.details.cargoDescription,
          containerNumber: shipment.details.containerNumber,
          vesselName: shipment.details.vesselName,
          voyageNumber: shipment.details.voyageNumber,
          estimatedArrival: shipment.schedule.estimatedArrival,
          estimatedDeparture: shipment.schedule.estimatedDeparture,
          actualDeparture: shipment.schedule.actualDeparture,
          departureStatus: shipment.schedule.departureStatus,
          departureStatusText: shipment.schedule.departureStatusText,
          delayReason: shipment.schedule.delayReason,
          history: history,
        });
      } else {
        setTrackingError(
          data.error ||
            'Tracking number not found. Please check your tracking number and try again.'
        );
      }
    } catch (error) {
      console.error('Tracking error:', error);
      setTrackingError(
        'An error occurred while tracking your shipment. Please try again.'
      );
    } finally {
      setIsTracking(false);
    }
  };

  const getStatusName = (statusCode) => {
    const statusMap = {
      LOADING_ORIGIN: 'Loading',
      DEPARTED_ORIGIN: 'Departed',
      IN_TRANSIT: 'In Transit',
      ARRIVED_DESTINATION: 'Arrived',
      LOAD_OFF: 'Load Off',
      CUSTOMS_CLEARANCE: 'Customs Clearance',
      OUT_FOR_DELIVERY: 'Out for Delivery',
      DELIVERED: 'Delivered',
    };
    return statusMap[statusCode] || statusCode;
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return '#28a745';
      case 'in transit':
        return '#007bff';
      case 'customs clearance':
        return '#ffc107';
      case 'out for delivery':
        return '#17a2b8';
      default:
        return '#6c757d';
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Shipment Tracking</h1>
          <p className={styles.heroSubtitle}>
            Track your shipments in real-time with our advanced tracking system
          </p>
        </div>
      </section>

      {/* Tracking Form Section */}
      <section className={pageStyles.trackingSection}>
        <div className="container">
          <div className={pageStyles.trackingContainer}>
            <div className={pageStyles.trackingHeader}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/tracking.svg"
                alt="Cargo tracking icon - Track your shipment"
                className={pageStyles.trackingIcon}
                loading="lazy"
                decoding="async"
              />
              <div>
                <h2>TRACK YOUR CARGO</h2>
                <p>
                  Enter your tracking number to monitor your shipment location.
                </p>
              </div>
            </div>

            <form onSubmit={handleTracking} className={pageStyles.trackingForm}>
              <div className={pageStyles.trackingInputGroup}>
                <input
                  type="text"
                  placeholder="Enter your tracking number..."
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className={pageStyles.trackingInput}
                  required
                />
                <button
                  type="submit"
                  className={pageStyles.trackingButton}
                  disabled={isTracking}
                >
                  {isTracking ? '🔍 Tracking...' : '🔍 Track'}
                </button>
              </div>
            </form>

            {trackingError && (
              <div className={pageStyles.trackingError}>
                <span>⚠️</span>
                <p>{trackingError}</p>
              </div>
            )}

            {trackingResult && (
              <div className={pageStyles.trackingResult}>
                <div className={pageStyles.resultHeader}>
                  <div className={pageStyles.resultHeaderLeft}>
                    <h3>Shipment Information</h3>
                    <span className={pageStyles.resiNumber}>
                      Tracking Number: {trackingResult.trackingNumber}
                    </span>
                  </div>
                  <span
                    className={pageStyles.statusBadge}
                    style={{
                      backgroundColor: getStatusColor(trackingResult.status),
                    }}
                  >
                    {trackingResult.status}
                  </span>
                </div>

                {/* Departure Status */}
                {trackingResult.departureStatus && (
                  <div
                    className={
                      trackingResult.departureStatus === 'on_time'
                        ? pageStyles.departureOnTime
                        : pageStyles.departureDelayed
                    }
                  >
                    <span className={pageStyles.departureIcon}>
                      {trackingResult.departureStatus === 'on_time'
                        ? '✅'
                        : '⚠️'}
                    </span>
                    <div>
                      <strong>
                        Departure Status: {trackingResult.departureStatusText}
                      </strong>
                      {trackingResult.departureStatus === 'on_time' ? (
                        <p>Departure on schedule</p>
                      ) : (
                        <>
                          {trackingResult.delayReason && (
                            <p className={pageStyles.delayReason}>
                              Reason: {trackingResult.delayReason}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Shipment Details */}
                <div className={pageStyles.resultDetails}>
                  <div className={pageStyles.detailGrid}>
                    <div className={pageStyles.detailItem}>
                      <span className={pageStyles.detailIcon}>🚀</span>
                      <div>
                        <label>Service</label>
                        <p>{trackingResult.service}</p>
                      </div>
                    </div>
                    <div className={pageStyles.detailItem}>
                      <span className={pageStyles.detailIcon}>📍</span>
                      <div>
                        <label>Current Location</label>
                        <p>{trackingResult.currentLocation}</p>
                      </div>
                    </div>
                    <div className={pageStyles.detailItem}>
                      <span className={pageStyles.detailIcon}>📅</span>
                      <div>
                        <label>Estimated Arrival</label>
                        <p>{trackingResult.estimatedArrival}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Shipment Table Section - Hidden */}
      <section style={{ display: 'none' }} className={styles.trackingSection}>
        <div className="container">
          <ShipmentTable />

          <div className={styles.infoBox}>
            <h3>About This Demo</h3>
            <p>
              This page demonstrates the integration of <strong>TanStack Table</strong> and{' '}
              <strong>TanStack Query</strong> in your Next.js application.
            </p>
            <ul>
              <li>
                <strong>TanStack Query:</strong> Handles data fetching, caching, and state management
              </li>
              <li>
                <strong>TanStack Table:</strong> Provides sorting, filtering, and pagination
              </li>
              <li>
                <strong>Features:</strong> Search functionality, sortable columns, pagination controls
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
