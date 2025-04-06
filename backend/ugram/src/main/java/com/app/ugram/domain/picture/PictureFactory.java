package com.app.ugram.domain.picture;

import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.UUID;

public class PictureFactory {
    public static PublicationPictureData createOriginalPictureData(MultipartFile pictureData, UUID userId, UUID publicationId) throws IOException {
        return new PublicationPictureData(pictureData.getBytes(), userId, PictureType.ORIGINAL, publicationId);
    }

    public static PublicationPictureData createCroppedPictureData(MultipartFile pictureData, UUID userId, UUID publicationId) throws IOException {
        BufferedImage originalPicture = ImageIO.read(pictureData.getInputStream());
        BufferedImage croppedSquare = getCroppedSquare(originalPicture);
        Image resultingImage = croppedSquare.getScaledInstance(300, 300, Image.SCALE_SMOOTH);
        BufferedImage croppedPicture = new BufferedImage(300, 300, BufferedImage.TYPE_INT_RGB);
        croppedPicture.getGraphics().drawImage(resultingImage, 0, 0, null);
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        ImageIO.write(croppedPicture, "jpg", byteArrayOutputStream);
        return new PublicationPictureData(byteArrayOutputStream.toByteArray(), userId, PictureType.CROPPED, publicationId);
    }

    private static BufferedImage getCroppedSquare(BufferedImage originalPicture) {
        int squareSide = Math.min(originalPicture.getWidth(), originalPicture.getHeight());

        int x = (originalPicture.getWidth() - squareSide) / 2;
        int y = (originalPicture.getHeight() - squareSide) / 2;
        return originalPicture.getSubimage(x, y, squareSide, squareSide);
    }
}
