import { mockProviders } from "./providersData";

/**
 * Classifies job complexity based on user input description.
 * Basic: Simple fixtures, bulb change, filter cleaning.
 * Intermediate: Water leaks, fan repairs, socket changes.
 * Complex: Compressor replacement, short circuits, deep full wash, tank leakage.
 */
export function classifyComplexity(description = "") {
  const text = description.toLowerCase();
  
  const complexKeywords = ["compressor", "leakage", "short circuit", "sparking", "db box", "deep wash", "carpet", "sofa", "full home", "board burn"];
  const intermediateKeywords = ["leak", "fitting", "repair", "wiring", "socket", "clogged", "unclog", "fan", "switch"];

  if (complexKeywords.some(kw => text.includes(kw))) {
    return {
      level: "Complex",
      multiplier: 1.5,
      reason: "High skill required: Requires certified expert and potential system diagnostic tools."
    };
  } else if (intermediateKeywords.some(kw => text.includes(kw))) {
    return {
      level: "Intermediate",
      multiplier: 1.2,
      reason: "Moderate skill required: Requires specialized tools and electrical/mechanical assembly."
    };
  } else {
    return {
      level: "Basic",
      multiplier: 1.0,
      reason: "Standard skill required: Simple task requiring basic hand tools."
    };
  }
}

/**
 * 6-Factor Multi-Factor Matching Algorithm
 * Factors:
 * 1. Sector/Distance match (20%)
 * 2. Specialty match (20%)
 * 3. Rating & review recency (20%)
 * 4. Operational reliability & cancellation history (25%)
 * 5. Cost competitive index based on price sensitivity (15%)
 * 6. Workload capacity (hard filter - if capacity is full, excluded or penalized)
 */
export function matchProviders({ category, userSector, description = "", preferredSlot = "", priceSensitivity = "medium" }) {
  const filtered = mockProviders.filter(p => p.category === category);
  
  if (filtered.length === 0) return [];

  const results = filtered.map(provider => {
    let traces = [];
    
    // 1. Sector Match / Distance (Simulated)
    const isDirectSector = provider.sectors.includes(userSector);
    let distanceScore = 0;
    let travelTimeMin = 0;
    if (isDirectSector) {
      distanceScore = 1.0;
      travelTimeMin = 12; // 12 mins travel
      traces.push(`Active in ${userSector} (Direct match, travel ~${travelTimeMin} mins). Score: 100/100.`);
    } else {
      distanceScore = 0.5;
      travelTimeMin = 35; // 35 mins travel
      traces.push(`Not locally stationed in ${userSector} but active nearby. Travel ~${travelTimeMin} mins. Score: 50/100.`);
    }

    // 2. Specialized Skill Match
    const descLower = description.toLowerCase();
    const specialtyTerms = provider.specialization.toLowerCase().split(", ");
    let skillMatchScore = 0.5; // base rating if category matches
    let matchedSkills = [];
    
    specialtyTerms.forEach(term => {
      const cleanedTerm = term.trim();
      if (descLower.includes(cleanedTerm) || cleanedTerm.split(" ").some(word => word.length > 3 && descLower.includes(word))) {
        skillMatchScore = 1.0;
        matchedSkills.push(term);
      }
    });
    
    if (skillMatchScore === 1.0) {
      traces.push(`Specialized skill match detected for [${matchedSkills.join(", ")}]. Score: 100/100.`);
    } else {
      traces.push(`General category expertise only. Score: 50/100.`);
    }

    // 3. Rating & Review Recency
    const ratingScore = provider.rating / 5.0; // max 5
    // Recency penalty: reviews over 10 days old lose weight
    const recencyWeight = 1.0 - Math.min(provider.reviewRecencyDays / 30.0, 0.3); 
    const finalRatingScore = ratingScore * recencyWeight;
    traces.push(`Rating: ${provider.rating}★, last review: ${provider.reviewRecencyDays} days ago. Combined score: ${(finalRatingScore * 100).toFixed(0)}/100.`);

    // 4. Operational Reliability & Cancellation History
    // reliabilityScore (on-time rate) combined with cancellation avoidance rate
    const cancellationAvoidance = 1.0 - provider.cancellationRate;
    const reliabilityScore = (provider.reliabilityScore * 0.6) + (cancellationAvoidance * 0.4);
    traces.push(`On-time Rate: ${(provider.reliabilityScore * 100).toFixed(0)}%, Cancel Risk: ${(provider.cancellationRate * 100).toFixed(0)}%. Reliability Score: ${(reliabilityScore * 100).toFixed(0)}/100.`);

    // 5. Cost Competitiveness based on price sensitivity
    let costScore = 1.0;
    const allRates = filtered.map(p => p.baseRate);
    const minRate = Math.min(...allRates);
    const maxRate = Math.max(...allRates);
    
    if (priceSensitivity === "high") {
      // Cheaper is highly favored
      costScore = 1.0 - ((provider.baseRate - minRate) / (maxRate - minRate || 1)) * 0.8;
      traces.push(`User price sensitivity HIGH. Base rate: ${provider.baseRate} PKR (Min: ${minRate} PKR). Score: ${(costScore * 100).toFixed(0)}/100.`);
    } else {
      // Balanced
      costScore = 1.0 - ((provider.baseRate - minRate) / (maxRate - minRate || 1)) * 0.3;
      traces.push(`User price sensitivity Medium/Low. Rate: ${provider.baseRate} PKR. Score: ${(costScore * 100).toFixed(0)}/100.`);
    }

    // 6. Capacity Load
    const capacityRatio = (provider.capacityPerDay - provider.currentJobsToday) / provider.capacityPerDay;
    let capacityScore = capacityRatio > 0 ? 1.0 : 0.0;
    if (capacityScore === 0) {
      traces.push(`Provider FULLY BOOKED today (${provider.currentJobsToday}/${provider.capacityPerDay} jobs). PENALIZED.`);
    } else {
      traces.push(`Provider capacity: ${provider.currentJobsToday}/${provider.capacityPerDay} loaded. Score: 100/100.`);
    }

    // Calculate Multi-Factor Weighted Composite Score (out of 100)
    // Weights: Distance (20%), Specialty (20%), Rating (20%), Reliability (25%), Price (15%)
    let compositeScore = (
      (distanceScore * 0.20) + 
      (skillMatchScore * 0.20) + 
      (finalRatingScore * 0.20) + 
      (reliabilityScore * 0.25) + 
      (costScore * 0.15)
    ) * 100;

    // Apply capacity filter penalty
    if (capacityScore === 0) {
      compositeScore = compositeScore * 0.2; // severe penalty for overbooked
    }

    return {
      provider,
      compositeScore: Math.round(compositeScore),
      travelTimeMin,
      traces
    };
  });

  // Sort by highest composite score
  return results.sort((a, b) => b.compositeScore - a.compositeScore);
}

/**
 * Dynamic Pricing Engine
 * Computes transparent breakdown based on:
 * - Base provider rate
 * - Urgency multiplier (High = Surge)
 * - Complexity surcharge
 * - Distance surcharge (travel time)
 * - Surge demand (if provider capacity is almost full)
 * - Loyalty discount
 */
export function calculatePriceQuote({ provider, urgency = "medium", complexity = "Basic", travelTimeMin = 10 }) {
  const baseRate = provider.baseRate;
  
  // 1. Distance surcharge
  const distanceFee = travelTimeMin * 15; // 15 PKR per travel minute
  
  // 2. Complexity surcharge
  let complexitySurcharge = 0;
  if (complexity === "Complex") {
    complexitySurcharge = 800;
  } else if (complexity === "Intermediate") {
    complexitySurcharge = 300;
  }

  // 3. Urgency surge
  let urgencySurge = 0;
  if (urgency === "high") {
    urgencySurge = 500;
  } else if (urgency === "medium") {
    urgencySurge = 150;
  }

  // 4. Busy provider surge (demand)
  const isHighDemand = provider.currentJobsToday >= provider.capacityPerDay - 2;
  const demandSurge = isHighDemand ? Math.round(baseRate * 0.15) : 0;

  // 5. Loyalty discount
  const loyaltyDiscount = 150; // flat discount

  const subtotal = baseRate + distanceFee + complexitySurcharge + urgencySurge + demandSurge;
  const total = Math.max(subtotal - loyaltyDiscount, 500); // Minimum 500 PKR

  return {
    baseRate,
    distanceFee,
    complexitySurcharge,
    urgencySurge,
    demandSurge,
    loyaltyDiscount,
    subtotal,
    total,
    isHighDemand
  };
}

/**
 * Simulates Dispute Handling & Price Adjustment
 * If user disputes quality or price, calculates a fair compensation refund or blacklist.
 */
export function resolveDispute({ disputeReason, booking, provider }) {
  let refundAmount = 0;
  let resolutionText = "";
  let actionTaken = "";
  let traces = [];

  traces.push(`Starting Antigravity dispute handling for Booking #${booking.id}...`);
  traces.push(`Complaint: "${disputeReason}" against ${provider.name}.`);

  const reason = disputeReason.toLowerCase();

  if (reason.includes("work") || reason.includes("quality") || reason.includes("kharab") || reason.includes("kam sahi")) {
    // Quality complaint
    refundAmount = Math.round(booking.quote.total * 0.5); // 50% refund
    resolutionText = `Antigravity evaluated the quality claim. We have initiated a 50% refund of ${refundAmount} PKR to your account and scheduled a free follow-up inspection.`;
    actionTaken = "50% REFUND + FREE RE-SERVICE";
    traces.push(`Quality defect detected. Provider rating impacted. Applied 50% refund.`);
  } else if (reason.includes("price") || reason.includes("zyada") || reason.includes("expensive") || reason.includes("paise")) {
    // Price dispute
    refundAmount = booking.quote.urgencySurge + booking.quote.demandSurge;
    if (refundAmount === 0) refundAmount = 300; // Flat 300 refund if no surges
    resolutionText = `Antigravity audited the quote. We have waived the urgency/surge fees and refunded ${refundAmount} PKR. Final revised cost is ${booking.quote.total - refundAmount} PKR.`;
    actionTaken = "SURGE FEES WAIVED";
    traces.push(`Price transparency audit complete. Surge and demand fees waived. Applied ${refundAmount} PKR refund.`);
  } else if (reason.includes("late") || reason.includes("no show") || reason.includes("nhi aya") || reason.includes("der")) {
    // No-show or severe delay
    refundAmount = booking.quote.total; // Full refund
    resolutionText = `Antigravity confirmed provider delay/no-show. The booking has been canceled with a 100% full refund of ${refundAmount} PKR, and a 200 PKR compensation voucher has been credited.`;
    actionTaken = "100% REFUND + COMP VOUCHER";
    traces.push(`Severe SLA breach: No-show. Triggered 100% refund. Provider reliability score penalized.`);
  } else {
    // General dispute
    refundAmount = 250;
    resolutionText = `Antigravity goodwill team resolved the issue. We have credited a goodwill refund of 250 PKR to your wallet.`;
    actionTaken = "GOODWILL WALLET CREDIT";
    traces.push(`General grievance. Applied flat 250 PKR goodwill credit.`);
  }

  return {
    refundAmount,
    resolutionText,
    actionTaken,
    traces
  };
}
