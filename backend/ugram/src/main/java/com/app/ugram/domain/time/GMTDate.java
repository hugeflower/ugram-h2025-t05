package com.app.ugram.domain.time;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

public class GMTDate {
    private static final int ZERO = 0;
    private static final ZoneId GMT_TIME_ZONE = ZoneId.of("GMT");

    private final ZonedDateTime zonedDateTime;

    public GMTDate(Instant instant) {
        this.zonedDateTime = ZonedDateTime.ofInstant(instant, GMT_TIME_ZONE);
    }

    public GMTDate(ZonedDateTime zonedDateTime) {
        this.zonedDateTime = zonedDateTime;
    }

    public GMTDate(LocalDate localDate) {
        this.zonedDateTime = localDate.atStartOfDay(GMT_TIME_ZONE);
    }

    public GMTDate(int year, int month, int day) {
        this.zonedDateTime = ZonedDateTime.of(year, month, day, ZERO, ZERO, ZERO, ZERO, GMT_TIME_ZONE);
    }

    public LocalDate toLocalDate() {
        return zonedDateTime.toLocalDate();
    }

    @Override
    public String toString() {
        return zonedDateTime.toString();
    }

    public String toString(DateTimeFormatter formatter) {
        return this.zonedDateTime.format(formatter);
    }

    public Boolean isAfter(GMTDate other) {
        return zonedDateTime.isAfter(other.zonedDateTime);
    }

    public Boolean isBefore(GMTDate other) {
        return zonedDateTime.isBefore(other.zonedDateTime);
    }

    public GMTDate plusDays(int days) {
        return new GMTDate(zonedDateTime.plusDays(days));
    }

    public GMTDate minusDays(int days) {
        return new GMTDate(zonedDateTime.minusDays(days));
    }

    public Boolean isBetweenInclusive(GMTDate start, GMTDate end) {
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
        GMTDate other = (GMTDate) obj;
        return zonedDateTime.equals(other.zonedDateTime);
    }
}
