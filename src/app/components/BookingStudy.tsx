"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./BookingStudy.module.css";

type Step = 0 | 1 | 2 | 3;
type ServiceId = "lesson" | "fitting";
type Appointment = { date: string; time: string; instructor: string };

const services = {
  lesson: {
    name: "Golf lesson",
    duration: "45 minutes",
    note: "Time to work on your game.",
  },
  fitting: {
    name: "Club fitting",
    duration: "60 minutes",
    note: "Time to find the right fit.",
  },
};
// Deliberately fictional availability. This illustration never calls a booking API.
const appointments: Record<ServiceId, Appointment[]> = {
  lesson: [
    { date: "14 May", time: "9:00 AM", instructor: "Jordan" },
    { date: "14 May", time: "11:30 AM", instructor: "Alex" },
    { date: "16 May", time: "2:00 PM", instructor: "Jordan" },
  ],
  fitting: [
    { date: "15 May", time: "10:00 AM", instructor: "Alex" },
    { date: "15 May", time: "1:00 PM", instructor: "Jordan" },
    { date: "17 May", time: "9:30 AM", instructor: "Alex" },
  ],
};
const steps = ["Service", "Availability", "Review", "Confirm"];
const titles = [
  "Start with the service.",
  "Find a time that fits.",
  "Check the whole appointment.",
  "One booking. All the details.",
];

/** Original portfolio illustration of the documented booking journey, not production UI. */
export default function BookingStudy() {
  const id = useId();
  const [step, setStep] = useState<Step>(0);
  const [serviceId, setServiceId] = useState<ServiceId>("lesson");
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef<Step>(0);
  const service = services[serviceId];

  useLayoutEffect(() => {
    if (step !== previousStep.current) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({
        block: "nearest",
        behavior: "instant",
      });
    }
    previousStep.current = step;
  }, [step]);

  function reset() {
    setServiceId("lesson");
    setAppointment(null);
    setStep(0);
  }

  const status =
    step === 3 && appointment
      ? `Sample confirmed: ${service.name}, ${appointment.date} at ${appointment.time}, with ${appointment.instructor}. No real appointment has been made.`
      : `Step ${step + 1} of 4. ${steps[step]}.`;

  return (
    <section className={styles.study} aria-labelledby={`${id}-label`}>
      <header className={styles.header}>
        <p id={`${id}-label`}>Interactive illustration · sample appointments</p>
        <span className={styles.registration} aria-hidden="true" />
      </header>
      <ol className={styles.progress} aria-label="Booking progress">
        {steps.map((label, index) => (
          <li
            key={label}
            className={index <= step ? styles.reached : undefined}
            aria-current={index === step ? "step" : undefined}
          >
            <span aria-hidden="true">
              {index < step ? "✓" : `0${index + 1}`}
            </span>
            {label}
          </li>
        ))}
      </ol>
      <div className={styles.workspace}>
        <div className={styles.choices}>
          <p className={styles.kicker}>PGA TOUR Superstore · booking study</p>
          <h2 ref={heading} tabIndex={-1} className={styles.title}>
            {titles[step]}
          </h2>
          {step === 0 && (
            <>
              <p className={styles.intro}>
                The service determines the next set of choices. Pick one to
                follow the sample journey.
              </p>
              <div
                className={styles.serviceOptions}
                role="group"
                aria-label="Choose a sample service"
              >
                {(Object.keys(services) as ServiceId[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={serviceId === key}
                    className={styles.serviceOption}
                    onClick={() => {
                      setServiceId(key);
                      if (key !== serviceId) setAppointment(null);
                    }}
                  >
                    <span className={styles.optionTop}>
                      <strong>{services[key].name}</strong>
                      <span className={styles.radio} aria-hidden="true" />
                    </span>
                    <span>{services[key].duration}</span>
                    <small>{services[key].note}</small>
                  </button>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <p className={styles.intro}>
                A date, a time, and an instructor. These sample options change
                with the service you choose.
              </p>
              <div
                className={styles.slots}
                role="group"
                aria-label="Choose a sample appointment"
              >
                {appointments[serviceId].map((slot) => (
                  <button
                    key={`${slot.date}-${slot.time}`}
                    type="button"
                    className={styles.slot}
                    aria-pressed={appointment === slot}
                    onClick={() => setAppointment(slot)}
                  >
                    <span>
                      <strong>{slot.date}</strong>
                      <small>with {slot.instructor}</small>
                    </span>
                    <span className={styles.slotTime}>
                      {slot.time}
                      <span className={styles.radio} aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <p className={styles.intro}>
                Bring the choices together before the final action. The summary
                carries the service and appointment details through the journey.
              </p>
              <div className={styles.reviewNote}>
                <span aria-hidden="true">+</span>
                <p>
                  {service.name} · {service.duration}
                  <br />
                  {appointment?.date}, {appointment?.time}
                  <br />
                  With {appointment?.instructor} at the sample store.
                </p>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <p className={styles.intro}>
                The sample journey is complete. Every choice is still visible in
                the confirmation.
              </p>
              <div className={styles.complete}>
                <span aria-hidden="true">✓</span>
                <div>
                  <strong>Sample confirmed</strong>
                  <p>No real appointment has been made.</p>
                </div>
              </div>
            </>
          )}
          <div className={styles.actions}>
            {step > 0 && step < 3 && (
              <button
                type="button"
                className={styles.back}
                onClick={() => setStep((step - 1) as Step)}
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                className={styles.primary}
                disabled={step === 1 && !appointment}
                onClick={() => setStep((step + 1) as Step)}
              >
                {step === 0
                  ? "Find a sample time"
                  : step === 1
                    ? "Review the details"
                    : "Confirm sample appointment"}
                <span aria-hidden="true">+</span>
              </button>
            ) : (
              <button type="button" className={styles.primary} onClick={reset}>
                Try another service <span aria-hidden="true">↺</span>
              </button>
            )}
          </div>
        </div>
        <aside
          className={`${styles.ticket} ${step === 3 ? styles.confirmed : ""}`}
          aria-label="Sample appointment summary"
        >
          <div className={styles.ticketTop}>
            <span>
              {step === 3 ? "Sample confirmation" : "Your sample appointment"}
            </span>
            <span aria-hidden="true">{step === 3 ? "✓" : "+"}</span>
          </div>
          <p className={styles.ticketTitle}>{service.name}</p>
          <p className={styles.duration}>{service.duration}</p>
          <div className={styles.ticketDate}>
            <span>{appointment?.date || "A date."}</span>
            <strong>{appointment?.time || "A time."}</strong>
          </div>
          <dl className={styles.details}>
            <div>
              <dt>Instructor</dt>
              <dd>{appointment?.instructor || "Choose with your time"}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Sample store</dd>
            </div>
            <div>
              <dt>Appointment</dt>
              <dd>
                {step === 3 ? "Illustration complete" : "Not yet confirmed"}
              </dd>
            </div>
          </dl>
          <p className={styles.ticketFoot}>
            The choices change.
            <br />
            The context stays with you.
          </p>
        </aside>
      </div>
      <div className={styles.systems}>
        <p className={styles.systemsLabel}>
          Three systems.
          <br />A shared journey.
        </p>
        <div
          className={styles.systemMap}
          aria-label="Conceptual relationship between the storefront, booking interface, and scheduling service"
        >
          <div>
            <strong>SFCC</strong>
            <span>Storefront context</span>
          </div>
          <div className={styles.systemCenter}>
            <strong>React</strong>
            <span>Booking interface</span>
          </div>
          <div>
            <strong>uSchedule</strong>
            <span>Scheduling service</span>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        <p>
          Reconstructed for this portfolio from the documented booking journey.
          Sample data; no live booking connection. The system map is conceptual.
        </p>
        <p role="status" aria-live="polite" className={styles.status}>
          {status}
        </p>
      </footer>
    </section>
  );
}
