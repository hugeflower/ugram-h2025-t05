package com.app.ugram.domain.time;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

public class UTCDateTime {
    private static final int ZERO = 0;
    private static final ZoneId UTC_TIME_ZONE = ZoneId.of("UTC");

    private final ZonedDateTime zonedDateTime;

    public UTCDateTime(Instant instant) {
        this.zonedDateTime = ZonedDateTime.ofInstant(instant, UTC_TIME_ZONE);
    }

    public UTCDateTime(ZonedDateTime zonedDateTime) {
        this.zonedDateTime = zonedDateTime;
    }

    public UTCDateTime(LocalDate localDate) {
        this.zonedDateTime = localDate.atStartOfDay(UTC_TIME_ZONE);
    }

    public UTCDateTime(int year, int month, int day) {
        this.zonedDateTime = ZonedDateTime.of(year, month, day, ZERO, ZERO, ZERO, ZERO, UTC_TIME_ZONE);
    }

    public LocalDate toLocalDate() {
        return zonedDateTime.toLocalDate();
    }

    @Override
    public String toString() {
        return zonedDateTime.toString().replace("[UTC]", "");
    }

    public String toString(DateTimeFormatter formatter) {
        return zonedDateTime.format(formatter).replace("[UTC]", "");
    }

    public Boolean isAfter(UTCDateTime other) {
        return zonedDateTime.isAfter(other.zonedDateTime);
    }

    public Boolean isBefore(UTCDateTime other) {
        return zonedDateTime.isBefore(other.zonedDateTime);
    }

    public UTCDateTime plusDays(int days) {
        return new UTCDateTime(zonedDateTime.plusDays(days));
    }

    public UTCDateTime minusDays(int days) {
        return new UTCDateTime(zonedDateTime.minusDays(days));
    }

    public Boolean isBetweenInclusive(UTCDateTime start, UTCDateTime end) {
        return !(isAfter(end) || isBefore(start));
    }

    @Override
    public int hashCode() {
        return zonedDateTime.hashCode();
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }
        UTCDateTime other = (UTCDateTime) obj;
        return zonedDateTime.equals(other.zonedDateTime);
    }
}
