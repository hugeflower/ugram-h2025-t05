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
        ByteArrayOutputStream byteArrayOutputStream = rescaleAndResizePicture(pictureData, 1024, 1024);
        return new PublicationPictureData(byteArrayOutputStream.toByteArray(), userId, PictureType.ORIGINAL, publicationId);
    }

    public static PublicationPictureData createCroppedPictureData(MultipartFile pictureData, UUID userId, UUID publicationId) throws IOException {
        ByteArrayOutputStream byteArrayOutputStream = rescaleAndResizePicture(pictureData, 48, 48);
        return new PublicationPictureData(byteArrayOutputStream.toByteArray(), userId, PictureType.CROPPED, publicationId);
    }

    private static BufferedImage getCroppedSquare(BufferedImage originalPicture) {
        int squareSide = Math.min(originalPicture.getWidth(), originalPicture.getHeight());

        int x = (originalPicture.getWidth() - squareSide) / 2;
        int y = (originalPicture.getHeight() - squareSide) / 2;
        return originalPicture.getSubimage(x, y, squareSide, squareSide);
    }

    private static ByteArrayOutputStream rescaleAndResizePicture(MultipartFile pictureData, int targetWidth, int targetHeight) throws IOException {
        BufferedImage originalPicture = ImageIO.read(pictureData.getInputStream());
        BufferedImage croppedSquare = getCroppedSquare(originalPicture);
        Image resultingImage = croppedSquare.getScaledInstance(targetWidth, targetHeight, Image.SCALE_SMOOTH);
        BufferedImage croppedPicture = new BufferedImage(targetWidth, targetHeight, BufferedImage.TYPE_INT_RGB);
        croppedPicture.getGraphics().drawImage(resultingImage, 0, 0, null);
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        ImageIO.write(croppedPicture, "jpg", byteArrayOutputStream);
        return byteArrayOutputStream;
    }
}
