import React, { useState, useEffect } from 'react';
import { FiPhone, FiMail, FiStar, FiActivity, FiDollarSign, FiAward, FiSettings, FiShield, FiCalendar, FiMapPin, FiBriefcase, FiAlertTriangle, FiUnlock } from 'react-icons/fi';
import Badge from '../../components/ui/Badge';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import workerService from '../../services/worker.service';
import toast from 'react-hot-toast';

export const WorkerDetails = ({ workerId, showHeader = true }) => {
  const [selectedId, setSelectedId] = useState(workerId || 1);
  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suspendDays, setSuspendDays] = useState('30');
  const [customDays, setCustomDays] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadWorkerDetails = async () => {
    setLoading(true);
    try {
      const res = await workerService.getWorkerById(selectedId);
      if (res.data && res.data.success && res.data.data) {
        setWorker(res.data.data);
      } else {
        setWorker(null);
      }
    } catch (e) {
      console.error("Failed to load worker details", e);
      setWorker(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (workerId) {
      setSelectedId(workerId);
    }
  }, [workerId]);

  useEffect(() => {
    loadWorkerDetails();
  }, [selectedId]);

  const handleSuspend = async (e) => {
    e.preventDefault();
    const days = suspendDays === 'custom' ? parseInt(customDays) : parseInt(suspendDays);
    if (!days || days <= 0) {
      toast.error("Please enter a valid number of days");
      return;
    }

    setSubmitting(true);
    try {
      const res = await workerService.suspendWorker(selectedId, days);
      if (res.data && res.data.success) {
        toast.success(`Worker suspended successfully for ${days} days!`);
        loadWorkerDetails();
      } else {
        toast.error(res.data.message || "Failed to suspend worker");
      }
    } catch (err) {
      toast.error("Failed to suspend worker");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUnsuspend = async () => {
    setSubmitting(true);
    try {
      const res = await workerService.unsuspendWorker(selectedId);
      if (res.data && res.data.success) {
        toast.success("Worker profile unlocked successfully!");
        loadWorkerDetails();
      } else {
        toast.error(res.data.message || "Failed to unlock worker");
      }
    } catch (err) {
      toast.error("Failed to unlock worker");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-main"></div>
        <span className="ml-3 text-sm text-muted-main">Loading worker details...</span>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="text-center py-12 border border-dashed border-border-main rounded-xl">
        <FiAlertTriangle className="mx-auto h-12 w-12 text-warning-main mb-3" />
        <h3 className="font-semibold text-text-main text-base">No Worker Selected</h3>
        <p className="text-xs text-muted-main mt-1">Please select a worker profile to view detail mappings.</p>
      </div>
    );
  }

  // Check if currently suspended
  const isSuspended = !worker.isActive && worker.suspendedUntil && new Date(worker.suspendedUntil) > new Date();

  return (
    <div className="flex flex-col gap-6 text-left">
      {showHeader && (
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-bold font-display text-text-main">Worker Profiling</h2>
            <p className="text-xs text-muted-main">Detailed ratings, KYC cards, logs, and account status.</p>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card & Suspension panel */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          {/* Summary Profile */}
          <div className="border border-border-main rounded-xl p-6 bg-bg-card shadow-premium flex flex-col gap-5">
            <div className="flex flex-col items-center text-center gap-2 border-b border-border-main pb-5">
              <div className="h-20 w-20 rounded-full overflow-hidden bg-primary-main/10 flex items-center justify-center font-display font-bold text-2xl text-primary-main border border-border-main">
                {worker.profileImage ? (
                  <img src={worker.profileImage} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  `${worker.firstName?.[0] || ''}${worker.lastName?.[0] || ''}`.toUpperCase() || 'W'
                )}
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg text-text-main">
                  {`${worker.firstName || ''} ${worker.lastName || ''}`.trim() || 'Worker Account'}
                </h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold mb-1">@{worker.userName}</p>
                <div className="flex items-center justify-center gap-2 mt-1.5">
                  <Badge variant={isSuspended ? 'danger' : worker.isActive ? 'success' : 'secondary'}>
                    {isSuspended ? 'Suspended' : worker.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  <Badge variant={worker.approvalStatus === 'Approved' ? 'success' : worker.approvalStatus === 'Pending' ? 'warning' : 'danger'}>
                    {worker.approvalStatus}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3.5 text-xs text-text-main">
              <div className="flex items-center gap-3">
                <FiPhone className="text-muted-main h-4 w-4" />
                <span>{worker.phoneNo || 'No phone record'}</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-muted-main h-4 w-4" />
                <span className="truncate">{worker.email || 'No email record'}</span>
              </div>
              <div className="flex items-center gap-3">
                <FiBriefcase className="text-muted-main h-4 w-4" />
                <span>Experience: {worker.experienceYears != null ? `${worker.experienceYears} Years` : 'Not specified'}</span>
              </div>
              <div className="flex items-center gap-3">
                <FiStar className="text-amber-500 h-4 w-4 fill-current" />
                <span>Average Rating: {Number(worker.averageRating).toFixed(1)} ⭐</span>
              </div>
              <div className="flex items-center gap-3">
                <FiCalendar className="text-muted-main h-4 w-4" />
                <span>Registered: {new Date(worker.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Suspended Alert & Action Panel */}
          <div className="border border-border-main rounded-xl p-6 bg-bg-card shadow-premium flex flex-col gap-4">
            <h4 className="font-display font-semibold text-sm text-text-main flex items-center gap-2 border-b border-border-main pb-3">
              <FiShield className="text-primary-main" /> Account Lock & Suspension
            </h4>

            {isSuspended ? (
              <div className="flex flex-col gap-4">
                <div className="p-4 bg-danger-main/10 border border-danger-main/20 rounded-lg flex gap-3 text-xs text-danger-main">
                  <FiAlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="font-bold">Currently Suspended</span>
                    <span>Suspended until: <b>{new Date(worker.suspendedUntil).toLocaleString()}</b>. Profile will auto-unlock after this date.</span>
                  </div>
                </div>
                <Button 
                  variant="success" 
                  onClick={handleUnsuspend} 
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-2 cursor-pointer"
                >
                  <FiUnlock className="h-4 w-4" />
                  Unlock Profile Now
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSuspend} className="flex flex-col gap-4">
                <div className="text-xs text-muted-main">
                  Temporarily lock this worker's profile. They will not be able to log in or accept bookings.
                </div>
                
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-muted-main uppercase">Suspension Period</label>
                    <select
                      value={suspendDays}
                      onChange={(e) => setSuspendDays(e.target.value)}
                      className="w-full px-3 py-2 text-sm border rounded-md border-border-main bg-bg-surface text-text-main focus:outline-none focus:ring-1 focus:ring-primary-main"
                    >
                      <option value="7">7 Days</option>
                      <option value="15">15 Days</option>
                      <option value="30">30 Days (Recommended)</option>
                      <option value="90">90 Days</option>
                      <option value="custom">Custom Days</option>
                    </select>
                  </div>

                  {suspendDays === 'custom' && (
                    <Input
                      label="Custom Days"
                      type="number"
                      min="1"
                      placeholder="e.g. 45"
                      value={customDays}
                      onChange={(e) => setCustomDays(e.target.value)}
                      required
                    />
                  )}
                </div>

                <Button 
                  variant="danger" 
                  type="submit" 
                  disabled={submitting}
                  className="w-full py-2 cursor-pointer"
                >
                  {submitting ? 'Applying suspension...' : 'Suspend Profile'}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* KYC & Verification Details */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* General Details & Address */}
          <div className="border border-border-main rounded-xl p-6 bg-bg-card shadow-premium flex flex-col gap-4">
            <h4 className="font-display font-semibold text-sm text-text-main flex items-center gap-2 border-b border-border-main pb-3">
              <FiMapPin className="text-primary-main" /> Address & Location Mapping
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-text-main">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-muted-main">Full Address</span>
                <span className="font-semibold">{worker.address || 'Not Provided'}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-muted-main">Pincode</span>
                <span className="font-semibold">{worker.pinCode || 'Not Provided'}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-muted-main">City</span>
                <span className="font-semibold">{worker.cityName || 'Not Provided'}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-muted-main">State & Country</span>
                <span className="font-semibold">
                  {worker.stateName || 'Not Provided'}, {worker.countryName || 'Not Provided'}
                </span>
              </div>
            </div>
          </div>

          {/* Specialties / Assigned Services */}
          <div className="border border-border-main rounded-xl p-6 bg-bg-card shadow-premium flex flex-col gap-4">
            <h4 className="font-display font-semibold text-sm text-text-main flex items-center gap-2 border-b border-border-main pb-3">
              <FiBriefcase className="text-primary-main" /> Assigned Specialty Services
            </h4>
            <div className="flex flex-wrap gap-2">
              {worker.serviceNames && worker.serviceNames.length > 0 ? (
                worker.serviceNames.map((srv, idx) => (
                  <Badge key={idx} variant="primary" className="py-1 px-3 text-xs font-semibold">
                    {srv}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-muted-main">No specialties assigned to this worker.</span>
              )}
            </div>
          </div>

          {/* KYC Documents (Aadhar / PAN) */}
          <div className="border border-border-main rounded-xl p-6 bg-bg-card shadow-premium flex flex-col gap-5">
            <h4 className="font-display font-semibold text-sm text-text-main flex items-center gap-2 border-b border-border-main pb-3">
              <FiShield className="text-primary-main" /> Identity Documents & KYC Cards
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Aadhar Card */}
              <div className="p-4 border border-border-main bg-bg-surface rounded-xl flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-text-main">Aadhar Card</span>
                  <Badge variant={worker.aadharCardNo ? 'success' : 'danger'}>
                    {worker.aadharCardNo ? 'Uploaded' : 'Missing'}
                  </Badge>
                </div>
                <div className="text-xs">
                  <span className="text-muted-main">Number: </span>
                  <span className="font-mono font-bold text-text-main">{worker.aadharCardNo || 'Not Added'}</span>
                </div>
                <div className="h-32 w-full bg-bg-card border border-border-main rounded-lg overflow-hidden flex items-center justify-center relative group">
                  {worker.aadharImage ? (
                    <>
                      <img src={worker.aadharImage} alt="Aadhar Card" className="h-full w-full object-cover" />
                      <a 
                        href={worker.aadharImage} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold"
                      >
                        View Full Screen
                      </a>
                    </>
                  ) : (
                    <span className="text-[10px] text-muted-main">No Aadhar document image</span>
                  )}
                </div>
              </div>

              {/* PAN Card */}
              <div className="p-4 border border-border-main bg-bg-surface rounded-xl flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-text-main">PAN Card</span>
                  <Badge variant={worker.panCardNo ? 'success' : 'danger'}>
                    {worker.panCardNo ? 'Uploaded' : 'Missing'}
                  </Badge>
                </div>
                <div className="text-xs">
                  <span className="text-muted-main">Number: </span>
                  <span className="font-mono font-bold text-text-main">{worker.panCardNo || 'Not Added'}</span>
                </div>
                <div className="h-32 w-full bg-bg-card border border-border-main rounded-lg overflow-hidden flex items-center justify-center relative group">
                  {worker.panCardImage ? (
                    <>
                      <img src={worker.panCardImage} alt="PAN Card" className="h-full w-full object-cover" />
                      <a 
                        href={worker.panCardImage} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold"
                      >
                        View Full Screen
                      </a>
                    </>
                  ) : (
                    <span className="text-[10px] text-muted-main">No PAN document image</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WorkerDetails;
